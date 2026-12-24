import * as $ from '@goscript/builtin/index.js'
import * as bytes from '@goscript/bytes/index.js'
import * as context from '@goscript/context/index.js'
import * as errors from '@goscript/errors/index.js'
import * as io from '@goscript/io/index.js'
import * as url from '@goscript/net/url/index.js'
import * as time from '@goscript/time/index.js'

import { cleanPath, type Pattern } from './pattern.js'
import {
  Cookie,
  type CookieJar,
  ErrBodyReadAfterClose,
  ErrNoCookie,
  ErrNoLocation,
  ErrNotSupported,
  Header,
  Header_Add,
  Header_Clone,
  Header_Del,
  Header_Get,
  Header_Set,
  Header_Values,
  Header_Write,
  MaxBytesError,
  MethodGet,
  MethodHead,
  MethodPost,
  NoBody,
  ParseCookie,
  ParseHTTPVersion,
  ParseSetCookie,
  StatusNoContent,
  StatusNotFound,
  StatusNotModified,
  StatusOK,
  StatusText,
  badHTTPMessageError,
  headerEntries,
  isToken,
  parseHTTPBody,
  parseHTTPWire,
  requestBodyInfo,
  responseBody,
  shouldClose,
  splitRequestLine,
  type ResponseWriter,
} from './wire.js'

export class fetchResponseBody implements io.ReadCloser {
  private reader: bytes.Reader | null = null
  private closed = false

  constructor(
    private fetched: globalThis.Response,
    private requestContext: context.Context,
    private abortFetch: () => void,
    private stopContextWatch: () => void,
  ) {}

  public Read(p: $.Bytes): [number, $.GoError]
  public Read(p: $.Bytes): Promise<[number, $.GoError]>
  public Read(p: $.Bytes): [number, $.GoError] | Promise<[number, $.GoError]> {
    return this.readAsync(p)
  }

  private async readAsync(p: $.Bytes): Promise<[number, $.GoError]> {
    if (this.closed) {
      return [0, ErrBodyReadAfterClose]
    }
    if (this.reader == null) {
      const [data, err] = await readFetchBody(
        this.fetched,
        this.requestContext,
        this.abortFetch,
      )
      if (err != null) {
        this.stopContextWatch()
        return [0, err]
      }
      this.stopContextWatch()
      this.reader = bytes.NewReader(data)
    }
    return this.reader.Read(p)
  }

  public Close(): $.GoError {
    if (this.closed) {
      return null
    }
    this.closed = true
    this.stopContextWatch()
    if (this.reader == null) {
      this.abortFetch()
    }
    return null
  }
}

export class memoryResponseWriter implements ResponseWriter {
  public Code = StatusOK
  public Body = new bytes.Buffer()
  private headerMap = new Header()
  private wroteHeader = false

  public Header(): Header {
    return this.headerMap
  }

  public Write(p: $.Slice<number>): [number, $.GoError] {
    if (!this.wroteHeader) {
      this.WriteHeader(StatusOK)
    }
    return this.Body.Write(p)
  }

  public WriteHeader(statusCode: number): void {
    if (this.wroteHeader) {
      return
    }
    this.wroteHeader = true
    this.Code = statusCode
  }

  public Result(): Response {
    return new Response({
      Body: new responseBody(this.Body.Bytes()),
      Header: this.headerMap,
      StatusCode: this.Code,
    })
  }
}

export const inProcessServers = new Map<string, Handler>()
export let nextInProcessServerID = 1

export function RegisterInProcessServer(handler: Handler | null): string {
  const host = `goscript-httptest-${nextInProcessServerID++}.invalid`
  inProcessServers.set(host, handler ?? { ServeHTTP: NotFound })
  return `http://${host}`
}

export function UnregisterInProcessServer(rawURL: string): void {
  const [parsed] = url.Parse(rawURL)
  const host = $.pointerValueOrNil(parsed)?.Host ?? ''
  if (host !== '') {
    inProcessServers.delete(host)
  }
}

export function inProcessServerRequest(request: Request): Request {
  return request.asServerRequest()
}

export class Request {
  public Method: string
  public Proto: string
  public ProtoMajor: number
  public ProtoMinor: number
  public Body: io.ReadCloser | null
  // GetBody returns a new copy of Body. The fetch transport sends a body once
  // and never calls it; Request keeps it for code that does.
  public GetBody: (() => [io.ReadCloser | null, $.GoError]) | null
  public Header: Header
  public ContentLength: bigint
  public TransferEncoding: $.Slice<string>
  public Close: boolean
  public Host: string
  public Form: any
  public PostForm: any
  public MultipartForm: any
  public Trailer: Header
  public RequestURI: string
  public RemoteAddr: string
  public TLS: any
  public Cancel: any
  public Response: Response | $.VarRef<Response> | null
  public Pattern: string
  // pat, matches, and otherValues hold the routing state ServeMux records for
  // PathValue: the matched pattern, the values of its named wildcards in
  // pattern order, and the values set by SetPathValue for other names.
  public pat: Pattern | null
  public matches: string[]
  public otherValues: Map<string, string> | null
  private ctx: context.Context
  private target: url.URL = null!

  /** URL is the request target, nil for a zero Request. */
  get URL(): url.URL {
    return this.target
  }

  /** The setter accepts any *url.URL, including one boxed in a VarRef. */
  set URL(value: url.URL | $.VarRef<url.URL> | null) {
    this.target = $.pointerValueOrNil(value)!
  }

  constructor(
    init?: Partial<Omit<Request, 'URL'>> & {
      URL?: url.URL | $.VarRef<url.URL> | null
      ctx?: context.Context
    },
  ) {
    this.Method = init?.Method ?? ''
    this.URL = init?.URL ?? null!
    this.Proto = init?.Proto ?? 'HTTP/1.1'
    this.ProtoMajor = init?.ProtoMajor ?? 1
    this.ProtoMinor = init?.ProtoMinor ?? 1
    this.Body = init?.Body ?? null
    this.GetBody = init?.GetBody ?? null
    this.Header = init?.Header ?? new Header()
    this.ContentLength = init?.ContentLength ?? 0n
    this.TransferEncoding = init?.TransferEncoding ?? null
    this.Close = init?.Close ?? false
    this.Host = init?.Host ?? ''
    this.Form = init?.Form ?? null
    this.PostForm = init?.PostForm ?? null
    this.MultipartForm = init?.MultipartForm ?? null
    this.Trailer = init?.Trailer ?? new Header()
    this.RequestURI = init?.RequestURI ?? ''
    this.RemoteAddr = init?.RemoteAddr ?? ''
    this.TLS = init?.TLS ?? null
    this.Cancel = init?.Cancel ?? null
    this.Response = init?.Response ?? null
    this.Pattern = init?.Pattern ?? ''
    this.pat = init?.pat ?? null
    this.matches = init?.matches ?? []
    this.otherValues = init?.otherValues ?? null
    this.ctx =
      (init as { ctx?: context.Context } | undefined)?.ctx ??
      context.Background()
  }

  public Context(): context.Context {
    return this.ctx
  }

  public WithContext(ctx: context.Context): Request {
    return this.Clone(ctx)
  }

  public Clone(ctx: context.Context): Request {
    return new Request({
      Method: this.Method,
      URL: this.URL?.clone() ?? null,
      Proto: this.Proto,
      ProtoMajor: this.ProtoMajor,
      ProtoMinor: this.ProtoMinor,
      Body: this.Body,
      GetBody: this.GetBody,
      Header: Header_Clone(this.Header),
      ContentLength: this.ContentLength,
      TransferEncoding: this.TransferEncoding,
      Close: this.Close,
      Host: this.Host,
      Form: this.Form,
      PostForm: this.PostForm,
      MultipartForm: this.MultipartForm,
      Trailer: Header_Clone(this.Trailer),
      RequestURI: this.RequestURI,
      RemoteAddr: this.RemoteAddr,
      TLS: this.TLS,
      Cancel: this.Cancel,
      Response: this.Response,
      Pattern: this.Pattern,
      pat: this.pat,
      matches: [...this.matches],
      otherValues: this.otherValues == null ? null : new Map(this.otherValues),
      ctx,
    })
  }

  /**
   * PathValue returns the value of the named path wildcard of the pattern that
   * matched the request, or the value set for the name by SetPathValue. It
   * returns the empty string when there is neither.
   */
  public PathValue(name: string): string {
    const i = this.pat?.wildcardIndex(name) ?? -1
    return i >= 0 ?
        (this.matches[i] ?? '')
      : (this.otherValues?.get(name) ?? '')
  }

  /**
   * SetPathValue sets the value that PathValue returns for name. It does not
   * unescape value.
   */
  public SetPathValue(name: string, value: string): void {
    const i = this.pat?.wildcardIndex(name) ?? -1
    if (i >= 0) {
      this.matches[i] = value
      return
    }
    ;(this.otherValues ??= new Map()).set(name, value)
  }

  public UserAgent(): string {
    return Header_Get(this.Header, 'User-Agent')
  }

  public Referer(): string {
    return Header_Get(this.Header, 'Referer')
  }

  public ProtoAtLeast(major: number, minor: number): boolean {
    return (
      this.ProtoMajor > major ||
      (this.ProtoMajor === major && this.ProtoMinor >= minor)
    )
  }

  public Cookie(name: string): [Cookie | null, $.GoError] {
    for (const cookie of Array.from(this.Cookies() ?? [])) {
      if (cookie?.Name === name) {
        return [cookie, null]
      }
    }
    return [null, ErrNoCookie]
  }

  public Cookies(): $.Slice<Cookie | null> {
    const raw = Header_Get(this.Header, 'Cookie')
    if (raw === '') {
      return null
    }
    const [cookies] = ParseCookie(raw)
    return cookies
  }

  public AddCookie(cookie: Cookie | $.VarRef<Cookie> | null): void {
    const c = $.pointerValue<Cookie | null>(cookie)
    if (c != null) {
      Header_Add(this.Header, 'Cookie', c.String())
    }
  }

  public SetBasicAuth(username: string, password: string): void {
    const encoded = globalThis.btoa(`${username}:${password}`)
    Header_Set(this.Header, 'Authorization', `Basic ${encoded}`)
  }

  public BasicAuth(): [string, string, boolean] {
    const value = Header_Get(this.Header, 'Authorization')
    if (!value.startsWith('Basic ')) {
      return ['', '', false]
    }
    const decoded = globalThis.atob(value.slice('Basic '.length))
    const idx = decoded.indexOf(':')
    if (idx < 0) {
      return ['', '', false]
    }
    return [decoded.slice(0, idx), decoded.slice(idx + 1), true]
  }

  public FormValue(key: string): string {
    if (this.Form != null) {
      return url.Values_Get(this.Form, key)
    }
    const values = this.URL?.Query()?.get(key)
    return values == null || values.length === 0 ?
        ''
      : String($.arrayIndex(values, 0))
  }

  // ParseForm fills PostForm from an application/x-www-form-urlencoded
  // body of a POST, PUT or PATCH, read up to maxFormSize as net/http
  // does, and Form from PostForm followed by the URL query. Each map is
  // parsed once; a later call keeps it. The first parse error is
  // returned after both maps are set.
  public async ParseForm(): Promise<$.GoError> {
    let err: $.GoError = null
    if (this.PostForm == null) {
      if (
        this.Method === 'POST' ||
        this.Method === 'PUT' ||
        this.Method === 'PATCH'
      ) {
        ;[this.PostForm, err] = await parsePostForm(this)
      }
      if (this.PostForm == null) {
        this.PostForm = new Map<string, $.Slice<string>>()
      }
    }
    if (this.Form == null) {
      const form: url.Values = new Map<string, $.Slice<string>>()
      appendValues(form, this.PostForm)
      if (this.URL != null) {
        const [query, queryErr] = url.ParseQuery(this.URL.RawQuery)
        if (err == null) {
          err = queryErr
        }
        appendValues(form, query)
      }
      this.Form = form
    }
    return err
  }

  public contextErr(): $.GoError {
    return this.Context()?.Err?.() ?? null
  }

  public asServerRequest(): Request {
    const req = Object.assign(
      Object.create(Object.getPrototypeOf(this)),
      this,
    ) as Request
    req.RequestURI = this.URL?.RequestURI() ?? '/'
    req.Host = this.Host === '' ? (this.URL?.Host ?? '') : this.Host
    req.Body = this.Body ?? NoBody
    if (this.URL != null) {
      req.URL = this.URL.clone()
      req.URL.Scheme = ''
      req.URL.Host = ''
    }
    return req
  }

  public configureTestRequest(
    contentLength: bigint,
    target: string,
    isTLS: boolean,
  ): void {
    this.Body ??= NoBody
    this.ContentLength = contentLength
    this.RemoteAddr = '192.0.2.1:1234'
    this.RequestURI = target
    if (this.Host === '') {
      this.Host = 'example.com'
    }
    if (isTLS) {
      this.TLS = {}
    }
  }

  public setPatternMatch(
    pattern: string,
    pat: Pattern | null,
    matches: string[],
  ): void {
    this.Pattern = pattern
    this.pat = pat
    this.matches = matches
  }

  public withBodyLimit(w: ResponseWriter | null, n: number): Request {
    if (this.Body == null) {
      return this
    }
    const reqCopy = Object.assign(
      Object.create(Object.getPrototypeOf(this)),
      this,
    ) as Request
    reqCopy.Body = MaxBytesReader(w, this.Body, n)
    return reqCopy
  }
}

export class Response {
  public Status: string
  public StatusCode: number
  public Proto: string
  public ProtoMajor: number
  public ProtoMinor: number
  public Body: io.ReadCloser | null
  public Header: Header
  public ContentLength: bigint
  public TransferEncoding: $.Slice<string>
  public Close: boolean
  public Uncompressed: boolean
  public Trailer: Header
  public Request: Request | $.VarRef<Request> | null
  public TLS: any

  constructor(init?: Partial<Response>) {
    this.Status = init?.Status ?? ''
    this.StatusCode = init?.StatusCode ?? 0
    this.Proto = init?.Proto ?? 'HTTP/1.1'
    this.ProtoMajor = init?.ProtoMajor ?? 1
    this.ProtoMinor = init?.ProtoMinor ?? 1
    this.Body = init?.Body ?? null
    this.Header = init?.Header ?? new Header()
    this.ContentLength = init?.ContentLength ?? 0n
    this.TransferEncoding = init?.TransferEncoding ?? null
    this.Close = init?.Close ?? false
    this.Uncompressed = init?.Uncompressed ?? false
    this.Trailer = init?.Trailer ?? new Header()
    this.Request = init?.Request ?? null
    this.TLS = init?.TLS ?? null
    if (this.Status === '' && this.StatusCode !== 0) {
      const text = StatusText(this.StatusCode)
      this.Status =
        text === '' ? String(this.StatusCode) : `${this.StatusCode} ${text}`
    }
  }

  public clearBodyForHead(): void {
    this.Body = NoBody
  }

  public clone(): Response {
    return new Response({
      Body: this.Body,
      Header: this.Header,
      Status: this.Status,
      StatusCode: this.StatusCode,
      Proto: this.Proto,
      ProtoMajor: this.ProtoMajor,
      ProtoMinor: this.ProtoMinor,
      ContentLength: this.ContentLength,
      TransferEncoding: this.TransferEncoding,
      Close: this.Close,
      Uncompressed: this.Uncompressed,
      Trailer: this.Trailer,
      Request: this.Request,
      TLS: this.TLS,
    })
  }

  public Cookies(): $.Slice<Cookie | null> {
    const values = Header_Values(this.Header, 'Set-Cookie')
    if (values == null) {
      return null
    }
    const cookies: Array<Cookie | null> = []
    for (const value of Array.from(values)) {
      const [cookie] = ParseSetCookie(String(value))
      if (cookie != null) {
        cookies.push(cookie)
      }
    }
    return $.arrayToSlice(cookies)
  }

  public Location(): [any, $.GoError] {
    const location = Header_Get(this.Header, 'Location')
    if (location === '') {
      return [null, ErrNoLocation]
    }
    try {
      return [new URL(location), null]
    } catch (err) {
      return [null, errors.New(String(err))]
    }
  }

  public ProtoAtLeast(major: number, minor: number): boolean {
    return (
      this.ProtoMajor > major ||
      (this.ProtoMajor === major && this.ProtoMinor >= minor)
    )
  }

  public Write(w: io.Writer): io.Awaitable<$.GoError> {
    const write = (data: $.Bytes): io.Awaitable<io.IOResult> =>
      io.mapResult(w.Write(data), ([n, err]) => {
        if (err != null) {
          return [n, err]
        }
        return [n, n === $.len(data) ? null : io.ErrShortWrite]
      })
    const self = this
    return io.runIO(
      (function* (): Generator<
        io.Awaitable<io.IOResult>,
        $.GoError,
        io.IOResult
      > {
        let [, err] = yield write(
          $.stringToBytes(`${self.Proto} ${self.Status}\r\n`),
        )
        if (err != null) {
          return err
        }
        ;[, err] = yield io.mapResult(Header_Write(self.Header, w), (err) => [
          0,
          err,
        ])
        if (err != null) {
          return err
        }
        ;[, err] = yield write($.stringToBytes('\r\n'))
        if (err != null) {
          return err
        }
        if (self.Body == null) {
          return null
        }
        const buf = $.makeSlice<number>(32 * 1024, undefined, 'byte')
        while (true) {
          const [n, readErr] = yield self.Body!.Read(buf)
          if (n > 0) {
            ;[, err] = yield write($.goSlice(buf, 0, n))
            if (err != null) {
              return err
            }
          }
          if (readErr === io.EOF) {
            return null
          }
          if (readErr != null) {
            return readErr
          }
        }
      })(),
    )
  }
}

export class Client {
  public Transport: RoundTripper | null
  // CheckRedirect must stay nil: this Client never follows redirects
  // itself (the browser follows them inside fetch), so Do fails with
  // errCheckRedirectUnsupported instead of ignoring the policy.
  public CheckRedirect:
    | ((req: Request | null, via: $.Slice<Request | null>) => $.GoError)
    | null
  // Jar adds its cookies for the request URL to each request and stores
  // the cookies each response sets for that URL. The fetch Transport can
  // neither send a Cookie header nor read Set-Cookie, so Do fails with
  // errJarUnsupported when a Jar meets it.
  public Jar: CookieJar | null
  // Timeout bounds one exchange including reading the response body.
  // Zero means no limit.
  public Timeout: time.Duration

  constructor(init?: Partial<Client>) {
    this.Transport = init?.Transport ?? null
    this.CheckRedirect = init?.CheckRedirect ?? null
    this.Jar = init?.Jar ?? null
    this.Timeout = init?.Timeout ?? 0n
  }

  // Do sends req through Transport. With a Timeout it sends a copy of req
  // under a deadline context and cancels that context when the response
  // body closes or the exchange fails. With a Jar it sends a copy carrying
  // the jar's cookies, so the caller's request is never modified.
  public async Do(
    _req: Request | $.VarRef<Request> | null,
  ): Promise<[Response | null, $.GoError]> {
    const transport = this.Transport ?? DefaultTransport
    if (this.CheckRedirect != null) {
      return [null, errCheckRedirectUnsupported]
    }
    if (this.Jar != null && transport instanceof Transport) {
      return [null, errJarUnsupported]
    }
    const req = $.pointerValueOrNil(_req)
    if (req == null || (this.Jar == null && this.Timeout <= 0n)) {
      return await transport.RoundTrip(_req)
    }
    let cancel: context.CancelFunc | null = null
    let ctx = req.Context()
    if (this.Timeout > 0n) {
      ;[ctx, cancel] = context.WithTimeout(ctx, this.Timeout)
    }
    const send = req.Clone(ctx)
    if (this.Jar != null) {
      for (const cookie of $.asArray(this.Jar.Cookies(send.URL))) {
        send.AddCookie(cookie)
      }
    }
    const [resp, err] = await transport.RoundTrip(send)
    if (err != null || resp == null) {
      cancel?.()
      return [resp, err]
    }
    if (this.Jar != null) {
      const cookies = resp.Cookies()
      if ($.asArray(cookies).length !== 0) {
        this.Jar.SetCookies(send.URL, cookies)
      }
    }
    if (cancel != null) {
      resp.Body = new cancelOnCloseBody(resp.Body ?? NoBody, cancel)
    }
    return [resp, null]
  }

  public async Get(url: string): Promise<[Response | null, $.GoError]> {
    const [req, err] = NewRequest(MethodGet, url, null)
    if (err != null) {
      return [null, err]
    }
    return await this.Do(req)
  }

  public async Head(url: string): Promise<[Response | null, $.GoError]> {
    const [req, err] = NewRequest(MethodHead, url, null)
    if (err != null) {
      return [null, err]
    }
    return await this.Do(req)
  }

  public async Post(
    url: string,
    contentType: string,
    body: io.Reader | null,
  ): Promise<[Response | null, $.GoError]> {
    const [req, err] = NewRequest(MethodPost, url, body)
    if (err != null || req == null) {
      return [null, err]
    }
    Header_Set(req.Header, 'Content-Type', contentType)
    return await this.Do(req)
  }

  public async PostForm(
    url: string,
    data: any,
  ): Promise<[Response | null, $.GoError]> {
    return await this.Post(
      url,
      'application/x-www-form-urlencoded',
      bytes.NewReader($.stringToBytes(encodeFormData(data))),
    )
  }

  public CloseIdleConnections(): void {
    const closer = this.Transport as {
      CloseIdleConnections?: () => void
    } | null
    closer?.CloseIdleConnections?.()
  }
}

export const DefaultClient = new Client()

// errCheckRedirectUnsupported reports a Client.CheckRedirect policy this
// Client cannot apply, because the browser follows redirects inside fetch.
const errCheckRedirectUnsupported = errors.New(
  'net/http: Client.CheckRedirect is not supported: the browser follows redirects',
)

// errJarUnsupported reports a Client.Jar on the fetch Transport, which
// cannot send Cookie headers or read Set-Cookie headers.
const errJarUnsupported = errors.New(
  'net/http: Client.Jar is not supported by the fetch Transport: the browser owns cookies',
)

// maxFormSize caps the url-encoded body ParseForm reads, as net/http does.
const maxFormSize = 10n << 20n

// parsePostForm reads and parses an application/x-www-form-urlencoded
// body. Other content types yield no values and no error.
async function parsePostForm(req: Request): Promise<[url.Values, $.GoError]> {
  if (req.Body == null) {
    return [null, errors.New('missing form body')]
  }
  const contentType = Header_Get(req.Header, 'Content-Type')
  const mediaType = contentType.split(';', 1)[0].trim().toLowerCase()
  if (mediaType !== 'application/x-www-form-urlencoded') {
    return [null, null]
  }
  const [body, readErr] = await io.ReadAll(
    io.LimitReader(req.Body, maxFormSize + 1n),
  )
  if (readErr != null) {
    return [null, readErr]
  }
  if (BigInt($.len(body)) > maxFormSize) {
    return [null, errors.New('http: POST too large')]
  }
  return url.ParseQuery($.bytesToString(body))
}

// appendValues adds every value of src to dst in key order of src.
function appendValues(dst: url.Values, src: url.Values): void {
  for (const [key, values] of src ?? []) {
    for (const value of $.asArray(values)) {
      url.Values_Add(dst, key, value)
    }
  }
}

// cancelOnCloseBody releases a Client.Timeout deadline when the response
// body closes, as net/http stops its timer.
class cancelOnCloseBody implements io.ReadCloser {
  constructor(
    private body: io.ReadCloser,
    private cancel: context.CancelFunc,
  ) {}

  public async Read(p: $.Bytes): Promise<[number, $.GoError]> {
    return await this.body.Read(p)
  }

  public async Close(): Promise<$.GoError> {
    try {
      return await this.body.Close()
    } finally {
      this.cancel?.()
    }
  }
}

export class ClientConn {}

export function encodeFormData(data: any): string {
  if (data == null) {
    return ''
  }
  if (typeof data.Encode === 'function') {
    return String(data.Encode())
  }
  if (data instanceof URLSearchParams) {
    return data.toString()
  }
  const entries =
    data instanceof Map ? Array.from(data.entries())
    : typeof data === 'object' ? Object.entries(data)
    : []
  entries.sort(([a], [b]) =>
    String(a) < String(b) ? -1
    : String(a) > String(b) ? 1
    : 0,
  )
  const params = new URLSearchParams()
  for (const [key, value] of entries) {
    appendFormValue(params, String(key), value)
  }
  return params.toString()
}

export function appendFormValue(
  params: URLSearchParams,
  key: string,
  value: unknown,
): void {
  const unwrapped = unwrapFormValue(value)
  if (unwrapped == null) {
    return
  }
  if ($.isArrayOrGoSlice(unwrapped)) {
    for (const item of unwrapped) {
      appendFormValue(params, key, item)
    }
    return
  }
  params.append(key, String(unwrapped))
}

export function unwrapFormValue(value: unknown): unknown {
  if ($.isVarRef(value)) {
    return value.value
  }
  if (typeof value === 'object' && value !== null && '__goValue' in value) {
    return (value as { __goValue: unknown }).__goValue
  }
  return value
}

export interface RoundTripper {
  RoundTrip(
    req: Request | $.VarRef<Request> | null,
  ): [Response | null, $.GoError] | Promise<[Response | null, $.GoError]>
}

export class Protocols {
  private bits = 0

  public HTTP1(): boolean {
    return (this.bits & 1) !== 0
  }

  public SetHTTP1(ok: boolean): void {
    this.setBit(1, ok)
  }

  public HTTP2(): boolean {
    return (this.bits & 2) !== 0
  }

  public SetHTTP2(ok: boolean): void {
    this.setBit(2, ok)
  }

  public UnencryptedHTTP2(): boolean {
    return (this.bits & 4) !== 0
  }

  public SetUnencryptedHTTP2(ok: boolean): void {
    this.setBit(4, ok)
  }

  public String(): string {
    const names: string[] = []
    if (this.HTTP1()) {
      names.push('HTTP1')
    }
    if (this.HTTP2()) {
      names.push('HTTP2')
    }
    if (this.UnencryptedHTTP2()) {
      names.push('UnencryptedHTTP2')
    }
    return `{${names.join(',')}}`
  }

  private setBit(bit: number, ok: boolean): void {
    this.bits = ok ? this.bits | bit : this.bits & ~bit
  }
}

export class HTTP2Config {
  public MaxConcurrentStreams = 0
  public StrictMaxConcurrentRequests = false
  public MaxDecoderHeaderTableSize = 0
  public MaxEncoderHeaderTableSize = 0
  public MaxReadFrameSize = 0
  public MaxReceiveBufferPerConnection = 0
  public MaxReceiveBufferPerStream = 0
  public SendPingTimeout = 0
  public PingTimeout = 0
  public WriteByteTimeout = 0
  public PermitProhibitedCipherSuites = false
  public CountError: ((errType: string) => void) | null = null

  constructor(init?: Partial<HTTP2Config>) {
    Object.assign(this, init)
  }
}

export class Transport implements RoundTripper {
  public Proxy:
    | ((req: Request | $.VarRef<Request> | null) => [any, $.GoError])
    | null = null
  public OnProxyConnectResponse:
    | ((
        ctx: context.Context,
        proxyURL: any,
        connectReq: Request,
        connectRes: Response,
      ) => $.GoError)
    | null = null
  public DialContext: any = null
  public Dial: any = null
  public DialTLSContext: any = null
  public DialTLS: any = null
  public TLSClientConfig: any = null
  public TLSHandshakeTimeout = 0
  public DisableKeepAlives = false
  public DisableCompression = false
  public MaxIdleConns = 0
  public MaxIdleConnsPerHost = 0
  public MaxConnsPerHost = 0
  public IdleConnTimeout = 0
  public ResponseHeaderTimeout = 0
  public ExpectContinueTimeout = 0
  public TLSNextProto: Map<string, any> | null = null
  public ProxyConnectHeader = new Header()
  public GetProxyConnectHeader:
    | ((
        ctx: context.Context,
        proxyURL: any,
        target: string,
      ) => [Header | null, $.GoError])
    | null = null
  public MaxResponseHeaderBytes = 0
  public WriteBufferSize = 0
  public ReadBufferSize = 0
  public ForceAttemptHTTP2 = false
  public HTTP2: HTTP2Config | null = null
  public Protocols: Protocols | null = null

  constructor(init?: Partial<Transport>) {
    Object.assign(this, init)
  }

  public async RoundTrip(
    req: Request | $.VarRef<Request> | null,
  ): Promise<[Response | null, $.GoError]> {
    const request = $.pointerValue<Request | null>(req)
    if (request == null) {
      return [null, errors.New('net/http: nil Request')]
    }
    const host = request.URL?.Host ?? ''
    const handler = host === '' ? null : inProcessServers.get(host)
    if (handler == null) {
      return await fetchRoundTrip(request)
    }
    const recorder = new memoryResponseWriter()
    let closeErr: $.GoError | undefined
    try {
      const served = handler.ServeHTTP(
        recorder,
        inProcessServerRequest(request),
      )
      if (served instanceof Promise) {
        await served
      }
    } finally {
      closeErr = (await request.Body?.Close?.()) ?? null
    }
    if (closeErr != null) {
      return [null, closeErr]
    }
    const response = recorder.Result()
    if (request.Method === MethodHead) {
      response.clearBodyForHead()
    }
    return [response, null]
  }

  public CloseIdleConnections(): void {}

  public CancelRequest(_req: Request | $.VarRef<Request> | null): void {}

  public RegisterProtocol(_scheme: string, _rt: RoundTripper): void {}

  public NewClientConn(
    _ctx: context.Context,
    _scheme: string,
    _address: string,
  ): [ClientConn | null, $.GoError] {
    return [null, ErrNotSupported]
  }

  public Clone(): Transport {
    return new Transport(this)
  }

  // Register the type so DefaultTransport.(*http.Transport) matches.
  static __typeInfo = $.registerStructType(
    'http.Transport',
    new Transport(),
    [
      $.methodSignature(
        'RoundTrip',
        [$.pointerType('http.Request')],
        [$.pointerType('http.Response'), 'error'],
      ),
      $.methodSignature('CloseIdleConnections'),
      $.methodSignature('Clone', [], [$.pointerType('http.Transport')]),
    ],
    Transport,
  )
}

export const DefaultTransport: RoundTripper = new Transport()

export async function fetchRoundTrip(
  request: Request,
): Promise<[Response | null, $.GoError]> {
  const requestBody = request.Body
  const closeRequestBody = async (): Promise<$.GoError> => {
    if (requestBody == null) {
      return null
    }
    return await requestBody.Close()
  }
  if (typeof globalThis.fetch !== 'function') {
    await closeRequestBody()
    return [
      null,
      errors.New('net/http: Client.Do is not implemented in GoScript'),
    ]
  }
  const ctxErr = request.contextErr()
  if (ctxErr != null) {
    await closeRequestBody()
    return [null, ctxErr]
  }
  const headers = new globalThis.Headers()
  for (const [key, values] of headerEntries(request.Header)) {
    for (const value of Array.from(values ?? [])) {
      headers.append(key, String(value))
    }
  }
  let body: Uint8Array | undefined
  if (
    requestBody != null &&
    request.Method !== MethodGet &&
    request.Method !== MethodHead
  ) {
    const [data, err] = await io.ReadAll(requestBody)
    const closeErr = await closeRequestBody()
    if (err != null) {
      return [null, err]
    }
    if (closeErr != null) {
      return [null, closeErr]
    }
    body = Uint8Array.from(data ?? [])
  } else {
    const closeErr = await closeRequestBody()
    if (closeErr != null) {
      return [null, closeErr]
    }
  }
  const fetchContext = newFetchContext(request.Context())
  try {
    const bodyInit = body == null ? undefined : Uint8Array.from(body).buffer
    const [fetched, fetchErr] = await fetchContext.wait(
      globalThis.fetch(request.URL?.String() ?? '', {
        method: request.Method || MethodGet,
        headers,
        body: bodyInit,
        signal: fetchContext.signal,
      }),
    )
    if (fetchErr != null || fetched == null) {
      fetchContext.stop()
      return [null, fetchErr]
    }
    const respHeader = new Header()
    fetched.headers.forEach((value, key) => Header_Add(respHeader, key, value))
    // fetch decodes every content coding but keeps the encoded headers, so
    // report the body as uncompressed with an unknown length, as Go does.
    const encoding = Header_Get(respHeader, 'Content-Encoding')
    const uncompressed =
      encoding !== '' && encoding.toLowerCase() !== 'identity'
    if (uncompressed) {
      Header_Del(respHeader, 'Content-Encoding')
      Header_Del(respHeader, 'Content-Length')
    }
    const bodyReader: io.ReadCloser =
      request.Method === MethodHead ?
        NoBody
      : new fetchResponseBody(
          fetched,
          request.Context(),
          fetchContext.abort,
          fetchContext.stop,
        )
    if (request.Method === MethodHead) {
      fetchContext.stop()
    }
    return [
      new Response({
        Status: `${fetched.status} ${fetched.statusText}`,
        StatusCode: fetched.status,
        Body: bodyReader,
        Header: respHeader,
        ContentLength:
          uncompressed ? -1n : (
            BigInt(fetched.headers.get('content-length') ?? -1)
          ),
        Uncompressed: uncompressed,
        Request: request,
      }),
      null,
    ]
  } catch (err) {
    fetchContext.stop()
    return [null, errorFromUnknown(err)]
  }
}

export function newFetchContext(requestContext: context.Context): {
  signal: AbortSignal | undefined
  abort: () => void
  stop: () => void
  wait: <T>(promise: Promise<T>) => Promise<[T | null, $.GoError]>
} {
  let stopped = false
  const watch = new $.SelectWait()
  const controller =
    typeof AbortController === 'undefined' ? null : new AbortController()
  const abort = () => {
    if (controller != null && !controller.signal.aborted) {
      controller.abort(requestContext?.Err?.() ?? context.Canceled)
    }
  }
  const requestDone = requestContext?.Done() ?? null
  const donePromise =
    requestDone == null ? null : (
      (async (): Promise<$.GoError> => {
        try {
          await requestDone.selectReceive(0, watch)
        } catch {
          // Closed channels and receive wakeups both mean the context is done.
        }
        const err = requestContext?.Err() ?? context.Canceled
        if (!stopped) {
          abort()
        }
        return err
      })()
    )
  return {
    signal: controller?.signal,
    abort,
    stop: () => {
      stopped = true
      watch.cancel()
    },
    wait: async <T>(promise: Promise<T>): Promise<[T | null, $.GoError]> => {
      const settle = promise.then(
        (value) => ({ value }),
        (thrown) => ({ thrown }),
      )
      if (donePromise == null) {
        const result = await settle
        if ('thrown' in result) {
          return [null, errorFromUnknown(result.thrown)]
        }
        return [result.value, null]
      }
      const result = await Promise.race<
        { value: T } | { err: $.GoError } | { thrown: unknown }
      >([settle, donePromise.then((err) => ({ err }))])
      if ('err' in result) {
        abort()
        return [null, result.err]
      }
      if ('thrown' in result) {
        return [
          null,
          requestContext?.Err?.() ?? errorFromUnknown(result.thrown),
        ]
      }
      return [result.value, null]
    },
  }
}

export function errorFromUnknown(err: unknown): $.GoError {
  const message =
    typeof err === 'object' && err != null && 'message' in err ?
      String((err as { message: unknown }).message)
    : String(err)
  return errors.New(message)
}

export async function readFetchBody(
  fetched: globalThis.Response,
  requestContext: context.Context,
  abortFetch: () => void,
): Promise<[Uint8Array, $.GoError]> {
  const fetchContext = newFetchContext(requestContext)
  const [buffer, err] = await fetchContext.wait(fetched.arrayBuffer())
  fetchContext.stop()
  if (err != null) {
    abortFetch()
    return [new Uint8Array(), err]
  }
  return [new Uint8Array(buffer ?? new ArrayBuffer(0)), null]
}

export type maybePromise<T> = io.Awaitable<T>

export type httpRange = {
  start: number
  length: number
}

export interface Handler {
  ServeHTTP(
    w: ResponseWriter | null,
    r: Request | $.VarRef<Request> | null,
  ): void | Promise<void>
}

$.registerInterfaceType('http.Handler', null, [
  {
    name: 'ServeHTTP',
    args: [
      { name: 'w', type: 'http.ResponseWriter' },
      {
        name: 'r',
        type: { kind: $.TypeKind.Pointer, elemType: 'http.Request' },
      },
    ],
    returns: [],
  },
])

// The other net/http interfaces are registered too, so that type assertions
// know them by name, as a handler asking its writer for http.Flusher does.
export const byteSlice = $.sliceType($.basicType('uint8'))
$.registerInterfaceType('http.ResponseWriter', null, [
  $.methodSignature('Header', [], ['http.Header']),
  $.methodSignature('Write', [['p', byteSlice]], [$.basicType('int'), 'error']),
  $.methodSignature('WriteHeader', [['statusCode', $.basicType('int')]]),
])
$.registerInterfaceType('http.Flusher', null, [$.methodSignature('Flush')])
$.registerInterfaceType('http.Hijacker', null, [
  $.methodSignature(
    'Hijack',
    [],
    ['net.Conn', $.pointerType('bufio.ReadWriter'), 'error'],
  ),
])
$.registerInterfaceType('http.CloseNotifier', null, [
  $.methodSignature(
    'CloseNotify',
    [],
    [$.channelType($.basicType('bool'), 'receive')],
  ),
])
$.registerInterfaceType('http.Pusher', null, [
  $.methodSignature(
    'Push',
    [
      ['target', $.basicType('string')],
      ['opts', $.pointerType('http.PushOptions')],
    ],
    ['error'],
  ),
])
$.registerInterfaceType('http.RoundTripper', null, [
  $.methodSignature(
    'RoundTrip',
    [['req', $.pointerType('http.Request')]],
    [$.pointerType('http.Response'), 'error'],
  ),
])
$.registerInterfaceType('http.CookieJar', null, [
  $.methodSignature('SetCookies', [
    ['u', $.pointerType('url.URL')],
    ['cookies', $.sliceType($.pointerType('http.Cookie'))],
  ]),
  $.methodSignature(
    'Cookies',
    [['u', $.pointerType('url.URL')]],
    [$.sliceType($.pointerType('http.Cookie'))],
  ),
])
$.registerInterfaceType('http.FileSystem', null, [
  $.methodSignature(
    'Open',
    [['name', $.basicType('string')]],
    ['http.File', 'error'],
  ),
])
$.registerInterfaceType('http.File', null, [
  $.methodSignature('Close', [], ['error']),
  $.methodSignature('Read', [['p', byteSlice]], [$.basicType('int'), 'error']),
  $.methodSignature(
    'Seek',
    [
      ['offset', $.basicType('int64')],
      ['whence', $.basicType('int')],
    ],
    [$.basicType('int64'), 'error'],
  ),
  $.methodSignature(
    'Readdir',
    [['count', $.basicType('int')]],
    [$.sliceType('fs.FileInfo'), 'error'],
  ),
  $.methodSignature('Stat', [], ['fs.FileInfo', 'error']),
])

export type HandlerFunc = (
  w: ResponseWriter | null,
  r: Request | $.VarRef<Request> | null,
) => void | Promise<void>

export function HandlerFunc_ServeHTTP(
  h: HandlerFunc | null,
  w: ResponseWriter | null,
  r: Request | $.VarRef<Request> | null,
): void | Promise<void> {
  if (!h) {
    throw new globalThis.Error('http: nil HandlerFunc')
  }
  return h(w, r)
}

export class maxBytesReader implements io.ReadCloser {
  private initialLimit: number
  private remaining: number
  private err: $.GoError = null

  constructor(
    private reader: io.ReadCloser,
    limit: number,
  ) {
    this.initialLimit = Math.max(0, limit)
    this.remaining = this.initialLimit
  }

  public Read(p: $.Bytes): io.Awaitable<io.IOResult> {
    const self = this
    return io.runIO(
      (function* (): Generator<
        io.Awaitable<io.IOResult>,
        io.IOResult,
        io.IOResult
      > {
        if (self.err != null) {
          return [0, self.err]
        }
        if ($.len(p) === 0) {
          return [0, null]
        }
        const readLen =
          $.len(p) - 1 > self.remaining ? self.remaining + 1 : $.len(p)
        const target = $.goSlice(p, 0, readLen)
        const [n, err] = yield self.reader.Read(target)
        if (n <= self.remaining) {
          self.remaining -= n
          self.err = err
          return [n, err]
        }
        const accepted = self.remaining
        self.remaining = 0
        self.err = new MaxBytesError({ Limit: self.initialLimit })
        return [accepted, self.err]
      })(),
    )
  }

  public Close(): io.Awaitable<$.GoError> {
    return this.reader.Close()
  }
}

export function MaxBytesReader(
  _w: ResponseWriter | null,
  r: io.ReadCloser | null,
  n: number,
): io.ReadCloser {
  return new maxBytesReader(r ?? NoBody, n)
}

export function Error(
  w: ResponseWriter | null,
  error: string,
  code: number,
): void {
  const header = w?.Header()
  if (
    header != null &&
    typeof (header as Promise<Header>).then !== 'function'
  ) {
    Header_Del(header as Header, 'Content-Length')
    Header_Set(header as Header, 'Content-Type', 'text/plain; charset=utf-8')
    Header_Set(header as Header, 'X-Content-Type-Options', 'nosniff')
  }
  w?.WriteHeader(code)
  w?.Write($.stringToBytes(error + '\n'))
}

export function NotFound(
  w: ResponseWriter | null,
  _r: Request | $.VarRef<Request> | null,
): void {
  Error(w, '404 page not found', StatusNotFound)
}

export async function Redirect(
  w: ResponseWriter | null,
  r: Request | $.VarRef<Request> | null,
  url: string,
  code: number,
): Promise<void> {
  if (w == null) {
    return
  }
  const req = $.pointerValue<Request | null>(r)
  url = redirectLocation(req, url)
  const header = await w.Header()
  const hadContentType = Header_Get(header, 'Content-Type') !== ''
  if (header != null) {
    Header_Set(header, 'Location', url)
    if (!hadContentType && req?.Method === MethodGet) {
      Header_Set(header, 'Content-Type', 'text/html; charset=utf-8')
    }
  }
  await w.WriteHeader(code)
  if (!hadContentType && req?.Method === MethodGet) {
    await w.Write(
      $.stringToBytes(`<a href="${url}">${StatusText(code)}</a>.\n\n`),
    )
  }
}

export function redirectLocation(req: Request | null, url: string): string {
  if (
    url === '' ||
    url.startsWith('/') ||
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.includes('://')
  ) {
    return url
  }
  const basePath = req?.URL?.Path ?? '/'
  const slash = basePath.lastIndexOf('/')
  const prefix = slash >= 0 ? basePath.slice(0, slash + 1) : '/'
  return cleanPath(prefix + url)
}

export function NewRequest(
  method: string,
  rawURL: string,
  body: io.Reader | null,
): [Request | null, $.GoError] {
  return NewRequestWithContext(context.Background(), method, rawURL, body)
}

export function NewRequestWithContext(
  ctx: context.Context,
  method: string,
  rawURL: string,
  body: io.Reader | null,
): [Request | null, $.GoError] {
  if (method === '') {
    method = MethodGet
  }
  if (!isToken(method)) {
    return [
      null,
      errors.New(`net/http: invalid method ${JSON.stringify(method)}`),
    ]
  }
  if (ctx == null) {
    return [null, errors.New('net/http: nil Context')]
  }
  const [parsed, err] = url.Parse(rawURL)
  if (err != null) {
    return [null, err]
  }
  const parsedURL = $.pointerValue(parsed)
  const bodyInfo = requestBodyInfo(body, 0n)
  return [
    new Request({
      Method: method,
      URL: parsedURL,
      Body: bodyInfo.Body,
      ContentLength: bodyInfo.ContentLength,
      Host: parsedURL.Host,
      ctx,
    }),
    null,
  ]
}

export async function Get(_url: string): Promise<[Response | null, $.GoError]> {
  const [req, err] = NewRequest(MethodGet, _url, null)
  if (err != null) {
    return [null, err]
  }
  return await DefaultClient.Do(req)
}

export async function Head(
  _url: string,
): Promise<[Response | null, $.GoError]> {
  const [req, err] = NewRequest(MethodHead, _url, null)
  if (err != null) {
    return [null, err]
  }
  return await DefaultClient.Do(req)
}

export async function Post(
  _url: string,
  contentType: string,
  body: io.Reader | null,
): Promise<[Response | null, $.GoError]> {
  const [req, err] = NewRequest(MethodPost, _url, body)
  if (err != null || req == null) {
    return [null, err]
  }
  Header_Set(req.Header, 'Content-Type', contentType)
  return await DefaultClient.Do(req)
}

export async function PostForm(
  _url: string,
  data: any,
): Promise<[Response | null, $.GoError]> {
  return await DefaultClient.PostForm(_url, data)
}

export function ProxyURL(
  fixedURL: any,
): (req: Request | $.VarRef<Request> | null) => [any, $.GoError] {
  return () => [fixedURL, null]
}

export function ProxyFromEnvironment(
  _req: Request | $.VarRef<Request> | null,
): [any, $.GoError] {
  return [null, null]
}

export async function ReadRequest(
  reader: any,
): Promise<[Request | null, $.GoError]> {
  const [wire, readErr] = await readHTTPWire(reader)
  if (readErr != null) {
    return [null, readErr]
  }
  const parsed = parseHTTPWire(wire)
  if (parsed.error != null) {
    return [null, parsed.error]
  }
  const [method, requestURI, proto] = splitRequestLine(parsed.startLine)
  if (method === '' || requestURI === '' || proto === '') {
    return [null, badHTTPMessageError('malformed HTTP request')]
  }
  if (!isToken(method)) {
    return [null, badHTTPMessageError(`invalid method ${method}`)]
  }
  const [protoMajor, protoMinor, protoOK] = ParseHTTPVersion(proto)
  if (!protoOK) {
    return [null, badHTTPMessageError(`malformed HTTP version ${proto}`)]
  }
  const [requestURL, urlErr] = url.ParseRequestURI(requestURI)
  if (urlErr != null) {
    return [null, urlErr]
  }
  const host = Header_Get(parsed.header, 'Host')
  Header_Del(parsed.header, 'Host')
  const bodyInfo = parseHTTPBody(parsed.header, parsed.body)
  if (bodyInfo.error != null) {
    return [null, bodyInfo.error]
  }
  return [
    new Request({
      Method: method,
      URL: $.pointerValue(requestURL),
      Proto: proto,
      ProtoMajor: protoMajor,
      ProtoMinor: protoMinor,
      Body: bodyInfo.body,
      Header: parsed.header,
      ContentLength: bodyInfo.contentLength,
      TransferEncoding: bodyInfo.transferEncoding,
      Close: shouldClose(protoMajor, protoMinor, parsed.header),
      Host: host,
      RequestURI: requestURI,
    }),
    null,
  ]
}

export async function ReadResponse(
  reader: any,
  req: Request | $.VarRef<Request> | null,
): Promise<[Response | null, $.GoError]> {
  const [wire, readErr] = await readHTTPWire(reader)
  if (readErr != null) {
    return [null, readErr]
  }
  const parsed = parseHTTPWire(wire)
  if (parsed.error != null) {
    return [null, parsed.error]
  }
  const match = /^(HTTP\/\d+\.\d+) ([0-9]{3})(?: (.*))?$/.exec(parsed.startLine)
  if (match == null) {
    return [null, badHTTPMessageError('malformed HTTP response')]
  }
  const [, proto, statusCodeText, statusText = ''] = match
  const [protoMajor, protoMinor, protoOK] = ParseHTTPVersion(proto)
  if (!protoOK) {
    return [null, badHTTPMessageError(`malformed HTTP version ${proto}`)]
  }
  const statusCode = Number(statusCodeText)
  const noBody =
    statusCode === StatusNoContent || statusCode === StatusNotModified
  const bodyInfo =
    noBody ?
      {
        body: NoBody,
        contentLength: 0n,
        transferEncoding: null,
        error: null,
      }
    : parseHTTPBody(parsed.header, parsed.body)
  if (bodyInfo.error != null) {
    return [null, bodyInfo.error]
  }
  return [
    new Response({
      Status: `${statusCodeText}${statusText === '' ? '' : ` ${statusText}`}`,
      StatusCode: statusCode,
      Proto: proto,
      ProtoMajor: protoMajor,
      ProtoMinor: protoMinor,
      Body: bodyInfo.body,
      Header: parsed.header,
      ContentLength: bodyInfo.contentLength,
      TransferEncoding: bodyInfo.transferEncoding,
      Close: shouldClose(protoMajor, protoMinor, parsed.header),
      Request: req,
    }),
    null,
  ]
}

export async function readHTTPWire(reader: any): Promise<[string, $.GoError]> {
  const r = $.pointerValueOrNil<any>(reader)
  if (r == null || typeof r.Read !== 'function') {
    return ['', errors.New('malformed HTTP message')]
  }
  const [data, err] = await io.ReadAll(r)
  if (err != null) {
    return ['', err]
  }
  return [$.bytesToString(data), null]
}
