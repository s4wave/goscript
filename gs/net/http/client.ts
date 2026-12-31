import * as $ from '@goscript/builtin/index.js'
import * as bytes from '@goscript/bytes/index.js'
import * as context from '@goscript/context/index.js'
import * as base64 from '@goscript/encoding/base64/index.js'
import * as errors from '@goscript/errors/index.js'
import * as io from '@goscript/io/index.js'
import * as mime from '@goscript/mime/index.js'
import type * as multipart from '@goscript/mime/multipart/index.js'
import * as url from '@goscript/net/url/index.js'
import * as strconv from '@goscript/strconv/index.js'
import * as time from '@goscript/time/index.js'

import { addCookie, Cookie, readCookies, readSetCookies } from './cookie.js'
import { cleanPath, type Pattern } from './pattern.js'
import {
  badStringError,
  bodyAllowedForStatus,
  connReader,
  fixPragmaCacheControl,
  ParseHTTPVersion,
  readHeader,
  readLine,
  type reader,
  readTransfer,
  restReader,
  shouldClose,
  transferWriter,
  writeString,
} from './transfer.js'
import {
  type CookieJar,
  DetectContentType,
  ErrBodyNotAllowed,
  ErrBodyReadAfterClose,
  ErrMissingBoundary,
  ErrMissingFile,
  ErrNoCookie,
  ErrNoLocation,
  ErrNotMultipart,
  ErrNotSupported,
  ErrUseLastResponse,
  Header,
  type HeaderMap,
  Header_Add,
  Header_Clone,
  Header_Del,
  Header_Get,
  Header_Set,
  Header_has,
  Header_WriteSubset,
  MaxBytesError,
  MethodGet,
  MethodHead,
  MethodPost,
  NoBody,
  StatusFound,
  StatusMovedPermanently,
  StatusNotFound,
  StatusOK,
  StatusPermanentRedirect,
  StatusSeeOther,
  StatusTemporaryRedirect,
  StatusText,
  TimeFormat,
  headerEntries,
  isToken,
  requestBodyInfo,
  responseBody,
  structFields,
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
  private readonly headerMap: HeaderMap = new Header()

  // The header is sent with the first byte, so later changes do not change it.
  private sentHeader: Header = null
  private flushed = false

  public Header(): Header {
    return this.headerMap
  }

  public Write(p: $.Slice<number>): [number, $.GoError] {
    if (this.sentHeader === null) {
      if (
        !this.headerMap.has('Content-Type') &&
        !this.headerMap.has('Transfer-Encoding')
      ) {
        Header_Set(this.headerMap, 'Content-Type', DetectContentType(p))
      }
      this.WriteHeader(StatusOK)
    }
    return bodyAllowedForStatus(this.Code) ?
        this.Body.Write(p)
      : [0, ErrBodyNotAllowed]
  }

  public WriteHeader(statusCode: number): void {
    if (this.sentHeader === null) {
      this.Code = statusCode
      this.sentHeader = Header_Clone(this.headerMap)
    }
  }

  public Flush(): void {
    this.WriteHeader(StatusOK)
    this.flushed = true
  }

  // Result returns the response that the client gets.
  public Result(request: Request | null = null): Response {
    const response = new Response({
      Header: this.sentHeader ?? this.headerMap,
      Status: `${this.Code} ${StatusText(this.Code)}`,
      StatusCode: this.Code,
      Proto: 'HTTP/1.1',
      ProtoMajor: 1,
      ProtoMinor: 1,
      ContentLength: -1n,
    })
    completeResponse(response, this.Body.Bytes(), this.flushed, request)
    return response
  }
}

// completeResponse gives a response its body and the fields that a server adds:
// the date, and the length of a short body or the chunks.
function completeResponse(
  response: Response,
  data: $.Bytes,
  flushed: boolean,
  request: Request | null,
): void {
  const length = $.len(data)
  response.Body = new responseBody(data)
  response.Request = request
  const header = (response.Header ??= new Header())
  if (!header.has('Date')) {
    Header_Set(header, 'Date', time.Now().UTC().Format(TimeFormat))
  }
  const declared = Header_Get(header, 'Content-Length')
  if (/^[0-9]+$/.test(declared)) {
    response.ContentLength = BigInt(declared)
  } else if (!bodyAllowedForStatus(response.StatusCode)) {
    response.ContentLength = 0n
  } else if (flushed || length > 2048) {
    response.TransferEncoding = $.arrayToSlice(['chunked'])
  } else if (request?.Method !== MethodHead || length > 0) {
    response.ContentLength = BigInt(length)
    Header_Set(header, 'Content-Length', String(length))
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

export class Request {
  public Method: string
  public Proto: string
  public ProtoMajor: number
  public ProtoMinor: number
  public Body: io.ReadCloser | null
  // GetBody returns a new copy of Body. The fetch transport sends a body once
  // and never calls it; Request keeps it for code that does.
  public GetBody: (() => io.Awaitable<[io.ReadCloser | null, $.GoError]>) | null
  public Header: Header
  public ContentLength: bigint
  public TransferEncoding: $.Slice<string>
  public Close: boolean
  public Host: string
  public Form: any
  public PostForm: any
  public MultipartForm: multipart.Form | $.VarRef<multipart.Form> | null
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
    this.Proto = init?.Proto ?? ''
    this.ProtoMajor = init?.ProtoMajor ?? 0
    this.ProtoMinor = init?.ProtoMinor ?? 0
    this.Body = init?.Body ?? null
    this.GetBody = init?.GetBody ?? null
    this.Header = init?.Header ?? null
    this.ContentLength = init?.ContentLength ?? 0n
    this.TransferEncoding = init?.TransferEncoding ?? null
    this.Close = init?.Close ?? false
    this.Host = init?.Host ?? ''
    this.Form = init?.Form ?? null
    this.PostForm = init?.PostForm ?? null
    this.MultipartForm = init?.MultipartForm ?? null
    this.Trailer = init?.Trailer ?? null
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
      TransferEncoding:
        this.TransferEncoding === null ?
          null
        : $.arrayToSlice([...$.asArray(this.TransferEncoding)]),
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
    const first =
      name === '' ? undefined : $.asArray(this.CookiesNamed(name))[0]
    return first === undefined ? [null, ErrNoCookie] : [first, null]
  }

  public Cookies(): $.Slice<Cookie | null> {
    return readCookies(this.Header, '')
  }

  public CookiesNamed(name: string): $.Slice<Cookie | null> {
    return name === '' ?
        $.arrayToSlice<Cookie | null>([])
      : readCookies(this.Header, name)
  }

  public AddCookie(cookie: Cookie | $.VarRef<Cookie> | null): void {
    addCookie(this.Header, $.pointerValue<Cookie>(cookie))
  }

  public SetBasicAuth(username: string, password: string): void {
    const encoded = $.pointerValue<base64.Encoding>(
      base64.StdEncoding,
    ).EncodeToString($.stringToBytes(`${username}:${password}`))
    Header_Set(this.Header, 'Authorization', `Basic ${encoded}`)
  }

  public BasicAuth(): [string, string, boolean] {
    const value = Header_Get(this.Header, 'Authorization')
    if (value.slice(0, 6).toLowerCase() !== 'basic ') {
      return ['', '', false]
    }
    const [bytes, err] = $.pointerValue<base64.Encoding>(
      base64.StdEncoding,
    ).DecodeString(value.slice(6))
    const decoded = err === null ? $.bytesToString(bytes) : ''
    const colon = decoded.indexOf(':')
    return colon < 0 ?
        ['', '', false]
      : [decoded.slice(0, colon), decoded.slice(colon + 1), true]
  }

  // FormValue returns the first value for key of the parsed form. It parses
  // the form if that was not done yet, and leaves out any error.
  public async FormValue(key: string): Promise<string> {
    if (this.Form === null) {
      await this.ParseMultipartForm(defaultMaxMemory)
    }
    return url.Values_Get(this.Form, key)
  }

  // PostFormValue is FormValue without the URL query.
  public async PostFormValue(key: string): Promise<string> {
    if (this.PostForm === null) {
      await this.ParseMultipartForm(defaultMaxMemory)
    }
    return url.Values_Get(this.PostForm, key)
  }

  public clone(): Request {
    return Object.assign(new Request(), this, {
      matches: [...this.matches],
    }) as Request
  }

  static __typeInfo = $.registerStructType(
    'http.Request',
    () => new Request(),
    [],
    Request,
    () =>
      structFields([
        ['Method', 'string'],
        ['URL', '*url.URL'],
        ['Proto', 'string'],
        ['ProtoMajor', 'int'],
        ['ProtoMinor', 'int'],
        ['Header', 'http.Header'],
        ['Body', 'io.ReadCloser'],
        [
          'GetBody',
          {
            kind: $.TypeKind.Function,
            params: [],
            results: ['io.ReadCloser', 'error'],
          },
        ],
        ['ContentLength', 'int64'],
        ['TransferEncoding', '[]string'],
        ['Close', 'bool'],
        ['Host', 'string'],
        ['Form', 'url.Values'],
        ['PostForm', 'url.Values'],
        ['MultipartForm', '*multipart.Form'],
        ['Trailer', 'http.Header'],
        ['RemoteAddr', 'string'],
        ['RequestURI', 'string'],
        ['TLS', '*tls.ConnectionState'],
        [
          'Cancel',
          $.channelType(
            { kind: $.TypeKind.Struct, methods: [], fields: [] },
            'receive',
          ),
        ],
        ['Response', '*http.Response'],
        ['Pattern', 'string'],
        ['ctx', 'context.Context'],
      ]),
  )

  // Write writes the request as a client sends it to a server, with the path
  // alone in its first line. It closes the body.
  public Write(w: io.Writer | null): Promise<$.GoError> {
    return writeRequest(this, w!, false)
  }

  // WriteProxy is Write for a proxy, which needs the whole URL.
  public WriteProxy(w: io.Writer | null): Promise<$.GoError> {
    return writeRequest(this, w!, true)
  }

  // MultipartReader hands ownership of the body to the streaming reader.
  // Go records the choice even if the first read of Content-Type fails.
  public async MultipartReader(): Promise<
    [multipart.Reader | null, $.GoError]
  > {
    if (this.MultipartForm === multipartByReader) {
      return [null, errors.New('http: MultipartReader called twice')]
    }
    if (this.MultipartForm != null) {
      return [null, errors.New('http: multipart handled by ParseMultipartForm')]
    }

    // Mark the request with a form that is not nil, as Go does.
    if (multipartByReader === undefined) {
      const { Form } = await loadMultipart()
      multipartByReader = new Form()
      multipartByReader.Value = new Map()
      multipartByReader.File = new Map()
    }
    this.MultipartForm = multipartByReader
    return this.multipartReader(true)
  }

  // multipartReader returns a reader of the multipart body, which is
  // form-data, or also mixed if allowMixed is set.
  private async multipartReader(
    allowMixed: boolean,
  ): Promise<[multipart.Reader | null, $.GoError]> {
    // Require a multipart body with a boundary.
    const header = Header_Get(this.Header, 'Content-Type')
    if (!header) return [null, ErrNotMultipart]
    if (this.Body == null) return [null, errors.New('missing form body')]
    const [mediaType, params, err] = mime.ParseMediaType(header)
    if (
      err != null ||
      (mediaType !== 'multipart/form-data' &&
        !(allowMixed && mediaType === 'multipart/mixed'))
    ) {
      return [null, ErrNotMultipart]
    }
    const boundary = params?.get('boundary')
    if (boundary === undefined) return [null, ErrMissingBoundary]

    // Read the body with Go's reader.
    const { NewReader } = await loadMultipart()
    return [$.pointerValue(NewReader(this.Body, boundary)), null]
  }

  // ParseMultipartForm parses a multipart/form-data body and adds its values
  // to Form and PostForm. It keeps up to maxMemory bytes of files in memory.
  public async ParseMultipartForm(maxMemory: bigint): Promise<$.GoError> {
    // Parse the URL query first, unless the body was already handled.
    if (this.MultipartForm === multipartByReader) {
      return errors.New('http: multipart handled by MultipartReader')
    }
    const formErr = this.Form == null ? await this.ParseForm() : null
    if (this.MultipartForm != null) return null

    // Read the whole form.
    const [reader, readerErr] = await this.multipartReader(false)
    if (reader == null) return readerErr
    const [form, readErr] = await reader.ReadForm(maxMemory)
    if (form == null) return readErr

    // Add its values to those of the URL query.
    const values = $.pointerValue(form).Value
    this.PostForm ??= new Map<string, $.Slice<string>>()
    appendValues(this.Form, values)
    appendValues(this.PostForm, values)
    this.MultipartForm = form
    return formErr
  }

  // FormFile opens the first file of the form key, and parses the form if
  // that was not done yet.
  public async FormFile(
    key: string,
  ): Promise<[multipart.File | null, multipart.FileHeader | null, $.GoError]> {
    // Parse the form, unless MultipartReader took the body.
    if (this.MultipartForm === multipartByReader) {
      return [
        null,
        null,
        errors.New('http: multipart handled by MultipartReader'),
      ]
    }
    if (this.MultipartForm == null) {
      const err = await this.ParseMultipartForm(defaultMaxMemory)
      if (err != null) return [null, null, err]
    }

    // Open the file.
    const files = $.pointerValue(this.MultipartForm).File?.get(key)
    if (files == null || $.len(files) === 0) return [null, null, ErrMissingFile]
    const header = $.pointerValue($.asArray(files)[0])
    const [file, err] = await header.Open()
    return [file, header, err]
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

  // isH2Upgrade reports whether this is the first message of an HTTP/2
  // connection without TLS.
  public isH2Upgrade(): boolean {
    return (
      this.Method === 'PRI' &&
      (this.Header?.size ?? 0) === 0 &&
      this.URL?.Path === '*' &&
      this.Proto === 'HTTP/2.0'
    )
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

  public setPatternMatch(
    pattern: string,
    pat: Pattern | null,
    matches: string[],
  ): void {
    this.Pattern = pattern
    this.pat = pat
    this.matches = matches
  }

  public withBodyLimit(w: ResponseWriter | null, n: bigint): Request {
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
    this.Proto = init?.Proto ?? ''
    this.ProtoMajor = init?.ProtoMajor ?? 0
    this.ProtoMinor = init?.ProtoMinor ?? 0
    this.Body = init?.Body ?? null
    this.Header = init?.Header ?? null
    this.ContentLength = init?.ContentLength ?? 0n
    this.TransferEncoding = init?.TransferEncoding ?? null
    this.Close = init?.Close ?? false
    this.Uncompressed = init?.Uncompressed ?? false
    this.Trailer = init?.Trailer ?? null
    this.Request = init?.Request ?? null
    this.TLS = init?.TLS ?? null
  }

  static __typeInfo = $.registerStructType(
    'http.Response',
    () => new Response(),
    [],
    Response,
    () =>
      structFields([
        ['Status', 'string'],
        ['StatusCode', 'int'],
        ['Proto', 'string'],
        ['ProtoMajor', 'int'],
        ['ProtoMinor', 'int'],
        ['Header', 'http.Header'],
        ['Body', 'io.ReadCloser'],
        ['ContentLength', 'int64'],
        ['TransferEncoding', '[]string'],
        ['Close', 'bool'],
        ['Uncompressed', 'bool'],
        ['Trailer', 'http.Header'],
        ['Request', '*http.Request'],
        ['TLS', '*tls.ConnectionState'],
      ]),
  )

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
    return readSetCookies(this.Header)
  }

  // Location returns the URL of the Location header, relative to that of the
  // request.
  public Location(): [url.URL | $.VarRef<url.URL> | null, $.GoError] {
    const location = Header_Get(this.Header, 'Location')
    if (location === '') {
      return [null, ErrNoLocation]
    }
    const base = $.pointerValueOrNil(this.Request)?.URL ?? null
    return base === null ? url.Parse(location) : base.Parse(location)
  }

  public ProtoAtLeast(major: number, minor: number): boolean {
    return (
      this.ProtoMajor > major ||
      (this.ProtoMajor === major && this.ProtoMinor >= minor)
    )
  }

  // Write writes the response as a server sends it. It closes the body.
  public async Write(w: io.Writer | null): Promise<$.GoError> {
    return await writeResponse(this, w!)
  }
}

export class Client {
  public Transport: RoundTripper | null
  // CheckRedirect decides whether to follow a redirect. The fetch Transport
  // follows redirects itself, so Do fails with errCheckRedirectUnsupported
  // when a policy meets it, instead of ignoring the policy.
  public CheckRedirect:
    | ((
        req: Request | $.VarRef<Request> | null,
        via: $.Slice<Request | $.VarRef<Request> | null>,
      ) => io.Awaitable<$.GoError>)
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

  // Do sends req through Transport and follows redirects, as CheckRedirect
  // allows. The fetch Transport follows those of a host by itself. With a
  // Timeout, req and the redirects have a deadline, which ends when the body of
  // the response is closed.
  //
  // An error of it is a url.Error with the method and address, as in Go.
  public async Do(
    _req: Request | $.VarRef<Request> | null,
  ): Promise<[Response | null, $.GoError]> {
    const first = $.pointerValue<Request>(_req)
    if (this.Timeout <= 0n || first.URL === null) {
      return await this.follow(first, first)
    }
    const [ctx, cancel] = context.WithTimeout(first.Context(), this.Timeout)
    const [resp, err] = await this.follow(first, first.Clone(ctx))
    if (resp === null || err !== null) {
      cancel!()
      return [resp, err]
    }
    resp.Body = new cancelOnCloseBody(resp.Body ?? NoBody, ctx, cancel)
    return [resp, null]
  }

  // follow sends req, a copy of first with the deadline, and then the requests
  // that the responses redirect to.
  private async follow(
    first: Request,
    req: Request,
  ): Promise<[Response | null, $.GoError]> {
    const method = first.Method || MethodGet
    const fail = (address: string, err: $.GoError): $.GoError => {
      const wrapped = new url.Error()
      wrapped.Op = method[0] + method.slice(1).toLowerCase()
      wrapped.URL = address
      wrapped.Err = err
      return $.interfaceValue<$.GoError>(
        wrapped as unknown as $.GoError,
        '*url.Error',
        $.pointerType('url.Error'),
      )
    }
    if (first.URL === null) {
      await first.Body?.Close()
      return [null, fail('', errors.New('http: nil Request.URL'))]
    }

    const via: Request[] = []
    let withBody = true
    let withSecrets = true
    for (;;) {
      const [resp, sendErr] = await this.send(req)
      if (sendErr !== null || resp === null) {
        const err =
          (
            this.Timeout > 0n &&
            first.contextErr() === null &&
            req.contextErr() !== null
          ) ?
            clientTimeoutError(sendErr)
          : sendErr
        return [resp, fail(addressWithoutPassword(req.URL), err)]
      }
      via.push(req)

      // Only a request whose body can be read again is sent again with it.
      const next = redirectMethod(req, resp, first)
      const location = Header_Get(resp.Header, 'Location')
      if (next === '') {
        return [resp, null]
      }
      if (next !== req.Method || !isBodyRedirect(resp.StatusCode)) {
        withBody = false
      }
      await req.Body?.Close()
      if (location === '') {
        return [resp, null]
      }

      const [parsed, err] = req.URL.Parse(location)
      if (err !== null) {
        await resp.Body?.Close()
        return [
          null,
          fail(
            addressWithoutPassword(req.URL),
            errors.New(
              `failed to parse Location header ${strconv.Quote(location)}: ${err.Error()}`,
            ),
          ),
        ]
      }
      const target = $.pointerValue<url.URL>(parsed)
      const relative = !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(location)
      withSecrets &&= isSameSite(first.URL, target)
      const redirected = new Request({
        Method: next,
        Response: resp,
        URL: target,
        Header: redirectHeader(first, resp, withSecrets, withBody, this.Jar),
        Host: relative && req.Host !== req.URL.Host ? req.Host : '',
        Cancel: first.Cancel,
        ctx: req.Context(),
      })
      if (withBody && first.GetBody !== null) {
        const [body, bodyErr] = await first.GetBody()
        if (bodyErr !== null) {
          await resp.Body?.Close()
          return [null, fail(addressWithoutPassword(req.URL), bodyErr)]
        }
        redirected.Body = body
        redirected.GetBody = first.GetBody
        redirected.ContentLength = first.ContentLength
      }
      if (req.URL.Scheme !== 'https' || target.Scheme !== 'http') {
        const referer =
          Header_Get(redirected.Header, 'Referer') ||
          addressWithoutUser(req.URL)
        Header_Set(redirected.Header, 'Referer', referer)
      }

      const redirectErr = await this.checkRedirect(redirected, via)
      if (redirectErr === ErrUseLastResponse) {
        return [resp, null]
      }
      // Read what is left of a short body, for the connection to be of use.
      if (resp.ContentLength <= 2048n) {
        await io.CopyN(io.Discard!, resp.Body!, 2048n)
      }
      await resp.Body?.Close()
      if (redirectErr !== null) {
        return [resp, fail(location, redirectErr)]
      }
      req = redirected
    }
  }

  private checkRedirect(req: Request, via: Request[]): io.Awaitable<$.GoError> {
    if (this.CheckRedirect !== null) {
      return this.CheckRedirect(
        req,
        $.arrayToSlice<Request | $.VarRef<Request> | null>([...via]),
      )
    }
    return via.length >= 10 ? errors.New('stopped after 10 redirects') : null
  }

  // send sends one request, with the cookies of the Jar. The response always
  // has a body.
  private async send(req: Request): Promise<[Response | null, $.GoError]> {
    const [resp, err] = await this.sendOnce(req)
    if (err !== null) {
      await resp?.Body?.Close()
      return [null, err]
    }
    if (resp !== null && resp.Body === null) {
      if (resp.ContentLength > 0n && req.Method !== MethodHead) {
        return [
          null,
          errors.New(
            `http: RoundTripper implementation returned a *Response with content length ${resp.ContentLength} but a nil Body`,
          ),
        ]
      }
      resp.Body = NoBody
    }
    return [resp, null]
  }

  private async sendOnce(req: Request): Promise<[Response | null, $.GoError]> {
    const transport = this.Transport ?? DefaultTransport
    if (transport instanceof Transport && transport.usesFetch(req)) {
      const err =
        this.CheckRedirect !== null ? errCheckRedirectUnsupported
        : this.Jar !== null ? errJarUnsupported
        : null
      if (err !== null) {
        await req.Body?.Close()
        return [null, err]
      }
    }
    if (this.Jar === null) {
      return await transport!.RoundTrip(req)
    }

    // Send a copy, so that the request of the caller is not changed.
    const copy = req.Clone(req.Context())
    copy.Header ??= new Header()
    const cookies = await this.Jar.Cookies(copy.URL)
    for (const cookie of $.asArray<Cookie | $.VarRef<Cookie> | null>(cookies)) {
      copy.AddCookie(cookie)
    }
    const [resp, err] = await transport!.RoundTrip(copy)
    const received = resp?.Cookies() ?? null
    if (err === null && $.len(received) > 0) {
      await this.Jar.SetCookies(copy.URL, received)
    }
    return [resp, err]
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
    target: string,
    data: url.Values,
  ): Promise<[Response | null, $.GoError]> {
    return await this.Post(
      target,
      'application/x-www-form-urlencoded',
      bytes.NewReader($.stringToBytes(url.Values_Encode(data))),
    )
  }

  public CloseIdleConnections(): void {
    const closer = this.Transport as {
      CloseIdleConnections?: () => void
    } | null
    closer?.CloseIdleConnections?.()
  }
}

export let DefaultClient = new Client()

export function __goscript_set_DefaultClient(
  value: Client | $.VarRef<Client> | null,
): void {
  DefaultClient = $.pointerValueOrNil(value) as Client
}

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

// isInProcess reports whether a server of this program answers at address.
function isInProcess(address: url.URL | null): boolean {
  return address !== null && inProcessServers.has(address.Host)
}

// A timeoutError is the error of a request that Client.Timeout ended.
class timeoutError {
  constructor(private readonly text: string) {}

  public Error(): string {
    return this.text
  }

  public Is(err: $.GoError): boolean {
    return err === context.DeadlineExceeded
  }

  public Timeout(): boolean {
    return true
  }

  public Temporary(): boolean {
    return true
  }
}

const awaitingHeaders = ' (Client.Timeout exceeded while awaiting headers)'
const readingBody =
  ' (Client.Timeout or context cancellation while reading body)'

function clientTimeoutError(err: $.GoError, text = awaitingHeaders): $.GoError {
  return $.interfaceValue<$.GoError>(
    new timeoutError(err!.Error() + text),
    '*http.timeoutError',
    $.pointerType('http.timeoutError'),
  )
}

// isBodyRedirect reports whether a redirect keeps the method and the body.
function isBodyRedirect(status: number): boolean {
  return (
    status === StatusTemporaryRedirect || status === StatusPermanentRedirect
  )
}

// redirectMethod returns the method of the request that resp redirects req to,
// or '' if it does not.
function redirectMethod(req: Request, resp: Response, first: Request): string {
  const method = req.Method || MethodGet
  if (isBodyRedirect(resp.StatusCode)) {
    const lost =
      first.GetBody === null && first.Body !== null && first.Body !== NoBody
    return lost ? '' : method
  }
  if (
    resp.StatusCode !== StatusMovedPermanently &&
    resp.StatusCode !== StatusFound &&
    resp.StatusCode !== StatusSeeOther
  ) {
    return ''
  }
  return method === MethodHead ? method : MethodGet
}

// isSameSite reports whether target is on the host of first or below it, so
// that it may get the credentials.
function isSameSite(first: url.URL, target: url.URL): boolean {
  if (first.Host === target.Host) {
    return true
  }
  const from = first.Hostname().toLowerCase()
  const to = target.Hostname().toLowerCase()
  return from === to || (!/[:%]/.test(to) && to.endsWith('.' + from))
}

// redirectHeader returns the header for a request that follows first.
function redirectHeader(
  first: Request,
  resp: Response,
  withSecrets: boolean,
  withBody: boolean,
  jar: CookieJar | null,
): Header {
  const header = Header_Clone(first.Header) ?? new Header()
  if (!withSecrets) {
    for (const key of [
      'Authorization',
      'Www-Authenticate',
      'Cookie',
      'Cookie2',
      'Proxy-Authorization',
      'Proxy-Authenticate',
    ]) {
      header.delete(key)
    }
  }
  if (!withBody) {
    for (const key of [
      'Content-Encoding',
      'Content-Language',
      'Content-Location',
      'Content-Type',
    ]) {
      header.delete(key)
    }
  }

  // With a jar, a cookie that the response sets comes from there.
  if (jar !== null && header.has('Cookie')) {
    const changed = new Set($.asArray(resp.Cookies()).map((c) => c!.Name))
    const kept = $.asArray(first.Cookies()).filter((c) => !changed.has(c!.Name))
    if (kept.length < $.len(first.Cookies())) {
      const texts = kept.map((c) => `${c!.Name}=${c!.Value}`)
      Header_Set(header, 'Cookie', texts.sort().join('; '))
    }
  }
  return header
}

function addressWithoutUser(address: url.URL): string {
  const copy = address.clone()
  copy.User = null
  return copy.String()
}

// loadMultipart loads Go's multipart package when a request first needs it.
// It brings in net and os, which other net/http programs start without.
const loadMultipart = () => import('@goscript/mime/multipart/index.js')

// defaultMaxMemory is the memory limit of the forms that FormValue parses.
const defaultMaxMemory = 32n << 20n

// multipartByReader is the form of every request whose body MultipartReader
// took. It is undefined until the first of them.
let multipartByReader: multipart.Form | undefined

// maxFormSize caps the url-encoded body ParseForm reads, as net/http does.
const maxFormSize = 10n << 20n

// parsePostForm reads and parses an application/x-www-form-urlencoded
// body. Other content types yield no values and no error.
async function parsePostForm(req: Request): Promise<[url.Values, $.GoError]> {
  if (req.Body == null) {
    return [null, errors.New('missing form body')]
  }
  const contentType =
    Header_Get(req.Header, 'Content-Type') || 'application/octet-stream'
  const [mediaType, , typeErr] = mime.ParseMediaType(contentType)
  if (mediaType !== 'application/x-www-form-urlencoded') {
    return [null, typeErr]
  }

  // A body that MaxBytesReader limits needs no limit of its own.
  const limited = req.Body instanceof maxBytesReader
  const [body, readErr] = await io.ReadAll(
    limited ? req.Body : io.LimitReader(req.Body, maxFormSize + 1n),
  )
  if (readErr != null) {
    return [null, typeErr ?? readErr]
  }
  if (!limited && BigInt($.len(body)) > maxFormSize) {
    return [null, errors.New('http: POST too large')]
  }
  const [values, err] = url.ParseQuery($.bytesToString(body))
  return [values, typeErr ?? err]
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
    private ctx: context.Context,
    private cancel: context.CancelFunc,
  ) {}

  public async Read(p: $.Bytes): Promise<[number, $.GoError]> {
    const [n, err] = await this.body.Read(p)
    const timedOut =
      err !== null &&
      err !== io.EOF &&
      this.ctx!.Err() === context.DeadlineExceeded
    return [n, timedOut ? clientTimeoutError(err, readingBody) : err]
  }

  public async Close(): Promise<$.GoError> {
    try {
      return await this.body.Close()
    } finally {
      this.cancel?.()
    }
  }
}

// ClientConn is a connection of its own to a server. Transport.NewClientConn
// makes none here.
export class ClientConn {
  public Available(): number {
    return 0
  }

  public Close(): $.GoError {
    return null
  }

  public Err(): $.GoError {
    return ErrNotSupported
  }

  public InFlight(): number {
    return 0
  }

  public Release(): void {}

  public Reserve(): $.GoError {
    return ErrNotSupported
  }

  public async RoundTrip(
    _req: Request | $.VarRef<Request> | null,
  ): Promise<[Response | null, $.GoError]> {
    return [null, ErrNotSupported]
  }

  public SetStateHook(
    _hook: ((conn: ClientConn | $.VarRef<ClientConn> | null) => void) | null,
  ): void {}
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

  public clone(): Protocols {
    const copy = new Protocols()
    copy.bits = this.bits
    return copy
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
  public SendPingTimeout: time.Duration = 0n
  public PingTimeout: time.Duration = 0n
  public WriteByteTimeout: time.Duration = 0n
  public PermitProhibitedCipherSuites = false
  public CountError: ((errType: string) => void) | null = null

  constructor(init?: Partial<HTTP2Config>) {
    Object.assign(this, init)
  }
}

type dial = (network: string, address: string) => io.Awaitable<[any, $.GoError]>
type dialContext = (
  ctx: context.Context,
  network: string,
  address: string,
) => io.Awaitable<[any, $.GoError]>

export class Transport implements RoundTripper {
  public Proxy:
    | ((
        req: Request | $.VarRef<Request> | null,
      ) => io.Awaitable<[url.URL | $.VarRef<url.URL> | null, $.GoError]>)
    | null = null
  public OnProxyConnectResponse:
    | ((
        ctx: context.Context,
        proxyURL: url.URL | $.VarRef<url.URL> | null,
        connectReq: Request | $.VarRef<Request> | null,
        connectRes: Response | $.VarRef<Response> | null,
      ) => io.Awaitable<$.GoError>)
    | null = null
  // The functions that connect to a server. Without one, fetch does.
  public DialContext: dialContext | null = null
  public Dial: dial | null = null
  public DialTLSContext: dialContext | null = null
  public DialTLS: dial | null = null
  public TLSClientConfig: any = null
  public TLSHandshakeTimeout: time.Duration = 0n
  public DisableKeepAlives = false
  public DisableCompression = false
  public MaxIdleConns = 0
  public MaxIdleConnsPerHost = 0
  public MaxConnsPerHost = 0
  public IdleConnTimeout: time.Duration = 0n
  public ResponseHeaderTimeout: time.Duration = 0n
  public ExpectContinueTimeout: time.Duration = 0n
  public TLSNextProto: Map<string, any> | null = null
  public ProxyConnectHeader: Header = null
  public GetProxyConnectHeader:
    | ((
        ctx: context.Context,
        proxyURL: url.URL | $.VarRef<url.URL> | null,
        target: string,
      ) => io.Awaitable<[Header, $.GoError]>)
    | null = null
  public MaxResponseHeaderBytes = 0n
  public WriteBufferSize = 0
  public ReadBufferSize = 0
  public ForceAttemptHTTP2 = false
  public HTTP2: HTTP2Config | $.VarRef<HTTP2Config> | null = null
  public Protocols: Protocols | $.VarRef<Protocols> | null = null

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
      const connect = this.connect(request)
      return connect === null ?
          await fetchRoundTrip(request)
        : await connRoundTrip(request, connect, this.DisableCompression)
    }
    return await handlerRoundTrip(request, handler)
  }

  // usesFetch reports whether RoundTrip sends req with fetch, which follows
  // redirects and keeps cookies by itself.
  public usesFetch(req: Request): boolean {
    return !isInProcess(req.URL) && this.connect(req) === null
  }

  // connect returns the function that connects to the server of request, or
  // null if the transport has none.
  private connect(
    request: Request,
  ): (() => io.Awaitable<[any, $.GoError]>) | null {
    const tls = request.URL?.Scheme === 'https'
    const port = request.URL?.Port() || (tls ? '443' : '80')
    const name = request.URL?.Hostname() ?? ''
    const address = `${name.includes(':') ? `[${name}]` : name}:${port}`
    const withContext = tls ? this.DialTLSContext : this.DialContext
    const without = tls ? this.DialTLS : this.Dial
    if (withContext !== null) {
      return () => withContext(request.Context(), 'tcp', address)
    }
    return without === null ? null : () => without('tcp', address)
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

export let DefaultTransport = $.interfaceValue<RoundTripper>(
  new Transport(),
  '*http.Transport',
  $.pointerType('http.Transport'),
)

export function __goscript_set_DefaultTransport(
  value: RoundTripper | null,
): void {
  DefaultTransport = value as RoundTripper
}

// addressWithoutPassword returns the text of a URL for an error, with *** for
// its password.
function addressWithoutPassword(
  _url: url.URL | $.VarRef<url.URL> | null,
): string {
  const address = $.pointerValueOrNil(_url)
  if (address === null) {
    return ''
  }
  const text = address.String()
  const user = $.pointerValueOrNil(address.User)
  if (user === null || !user.Password()[1]) {
    return text
  }
  return text.replace(user.String() + '@', user.Username() + ':***@')
}

// roundTripError returns the error of a request whose URL no Transport takes,
// or null.
function roundTripError(request: Request): $.GoError {
  const target = $.pointerValueOrNil(request.URL)
  if (target === null) {
    return errors.New('http: nil Request.URL')
  }
  // Besides those of Go, fetch reads the schemes of data that a page holds.
  if (!/^(?:https?|data|blob)$/.test(target.Scheme)) {
    return errors.New(
      `unsupported protocol scheme ${JSON.stringify(target.Scheme)}`,
    )
  }
  if (target.Scheme.startsWith('http') && target.Host === '') {
    return errors.New('http: no Host in request URL')
  }
  return null
}

// handlerRoundTrip answers request with a handler of this program, as its server
// would.
export async function handlerRoundTrip(
  request: Request,
  handler: Exclude<Handler, null>,
): Promise<[Response | null, $.GoError]> {
  const requestErr = request.contextErr()
  if (requestErr !== null) {
    await request.Body?.Close()
    return [null, requestErr]
  }

  // The client does not wait for the handler after the end of the context.
  let stop = () => true
  const ended = new Promise<$.GoError>((resolve) => {
    stop = context.AfterFunc(request.Context(), () =>
      resolve(request.contextErr()),
    )
  })
  const recorder = new memoryResponseWriter()
  const serve = async (): Promise<$.GoError> => {
    try {
      await handler.ServeHTTP(recorder, request.asServerRequest())
      return null
    } finally {
      await request.Body?.Close()
    }
  }
  try {
    const err = (await Promise.race([serve(), ended])) ?? request.contextErr()
    if (err !== null) {
      return [null, err]
    }
  } finally {
    stop()
  }
  const response = recorder.Result(request)
  if (request.Method === MethodHead) {
    response.clearBodyForHead()
  }
  return [response, null]
}

// dialUntilDone returns the connection that connect makes. It does not wait for
// one after the end of ctx, and closes a connection that comes too late.
async function dialUntilDone(
  ctx: context.Context,
  connect: () => io.Awaitable<[any, $.GoError]>,
): Promise<[any, $.GoError]> {
  let stop = () => true
  const ended = new Promise<[any, $.GoError]>((resolve) => {
    stop = context.AfterFunc(ctx, () => resolve([null, ctx!.Err()]))
  })
  const dialing = Promise.resolve(connect())
  try {
    return await Promise.race([dialing, ended])
  } finally {
    // AfterFunc has run if it cannot be stopped.
    if (!stop()) {
      dialing.then(
        ([conn]) => void $.pointerValueOrNil<io.Closer>(conn)?.Close(),
        () => {},
      )
    }
  }
}

// connRoundTrip sends request on a connection of its own, which ends with the
// body of the response.
async function connRoundTrip(
  request: Request,
  connect: () => io.Awaitable<[any, $.GoError]>,
  disableCompression: boolean,
): Promise<[Response | null, $.GoError]> {
  const requestErr = roundTripError(request) ?? request.contextErr()
  if (requestErr !== null) {
    await request.Body?.Close()
    return [null, requestErr]
  }
  const [dialed, err] = await dialUntilDone(request.Context(), connect)
  if (err !== null) {
    await request.Body?.Close()
    return [null, err]
  }
  const conn = $.pointerValue<Exclude<io.ReadWriteCloser, null>>(dialed)

  // As in Go, ask for a body that is decoded here, unless the caller does.
  const header = request.Header
  const zip =
    !disableCompression &&
    request.Method !== MethodHead &&
    !header?.has('Accept-Encoding') &&
    !header?.has('Range') &&
    typeof globalThis.DecompressionStream === 'function'
  const extra = zip ? 'Accept-Encoding: gzip\r\n' : ''

  // The server can answer before it has read all of the request. An end of the
  // context closes the connection, which ends both.
  const stop = context.AfterFunc(request.Context(), () => void conn.Close())
  const writing = writeRequest(request, conn, false, extra)
  const [resp, readErr] = await ReadResponse(new connReader(conn), request)
  if (resp === null) {
    stop()
    await conn.Close()
    const writeErr = await writing
    return [null, request.contextErr() ?? writeErr ?? readErr]
  }

  const body = resp.Body!
  resp.Body = {
    // The end of the context closes the connection, and is the reason then.
    Read: async (p) => {
      const [n, err] = await body.Read(p)
      return [
        n,
        err === null || err === io.EOF ? err : (request.contextErr() ?? err),
      ]
    },
    Close: async () => {
      stop()
      const err = await conn.Close()
      return err
    },
  }
  if (zip && Header_Get(resp.Header, 'Content-Encoding') === 'gzip') {
    const [data, err] = await io.ReadAll(resp.Body)
    if (err !== null) {
      return [null, err]
    }
    const stream = new Blob([$.bytesToUint8Array(data) as BlobPart])
      .stream()
      .pipeThrough(new globalThis.DecompressionStream('gzip'))
    const plain = await new globalThis.Response(stream).arrayBuffer()
    await resp.Body.Close()
    resp.Body = new responseBody(new Uint8Array(plain))
    Header_Del(resp.Header, 'Content-Encoding')
    Header_Del(resp.Header, 'Content-Length')
    resp.ContentLength = -1n
    resp.Uncompressed = true
  }
  return [resp, null]
}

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
  const requestErr = roundTripError(request) ?? request.contextErr()
  if (requestErr != null) {
    await closeRequestBody()
    return [null, requestErr]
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
        Proto: 'HTTP/1.1',
        ProtoMajor: 1,
        ProtoMinor: 1,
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
        self.err = new MaxBytesError({ Limit: BigInt(self.initialLimit) })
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
  n: bigint,
): io.ReadCloser {
  return new maxBytesReader(r ?? NoBody, Number(n))
}

export async function Error(
  w: ResponseWriter | null,
  error: string,
  code: number,
): Promise<void> {
  if (w == null) {
    return
  }
  const header = await w.Header()
  Header_Del(header, 'Content-Length')
  Header_Set(header, 'Content-Type', 'text/plain; charset=utf-8')
  Header_Set(header, 'X-Content-Type-Options', 'nosniff')
  await w.WriteHeader(code)
  await w.Write($.stringToBytes(error + '\n'))
}

export async function NotFound(
  w: ResponseWriter | null,
  _r: Request | $.VarRef<Request> | null,
): Promise<void> {
  await Error(w, '404 page not found', StatusNotFound)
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
  const req = $.pointerValue<Request>(r)
  url = redirectLocation(req, url)
  const header = await w.Header()

  // A short page tells old clients about the new address, unless the handler
  // has set the type of a page of its own.
  const hasContentType = Header_has(header, 'Content-Type')
  Header_Set(header, 'Location', escapeNonASCII(url))
  if (
    !hasContentType &&
    (req.Method === MethodGet || req.Method === MethodHead)
  ) {
    Header_Set(header, 'Content-Type', 'text/html; charset=utf-8')
  }
  await w.WriteHeader(code)
  if (!hasContentType && req.Method === MethodGet) {
    await w.Write(
      $.stringToBytes(
        `<a href="${htmlEscape(url)}">${StatusText(code)}</a>.\n\n`,
      ),
    )
  }
}

// redirectLocation makes the path of a reference on the same server absolute.
export function redirectLocation(req: Request, reference: string): string {
  const [parsed, err] = url.Parse(reference)
  const target = $.pointerValueOrNil<url.URL>(parsed)
  if (
    err !== null ||
    target === null ||
    target.Scheme !== '' ||
    target.Host !== ''
  ) {
    return reference
  }
  const mark = reference.indexOf('?')
  const name = mark < 0 ? reference : reference.slice(0, mark)
  const query = reference.slice(name.length)
  if (name.startsWith('/')) {
    return cleanPath(name) + query
  }
  const base = req.URL.EscapedPath() || '/'
  return cleanPath(base.slice(0, base.lastIndexOf('/') + 1) + name) + query
}

function escapeNonASCII(text: string): string {
  if (/^[\0-\x7f]*$/.test(text)) {
    return text
  }
  return Array.from($.stringToBytes(text) as Uint8Array, (byte) =>
    byte < 0x80 ? String.fromCharCode(byte) : '%' + byte.toString(16),
  ).join('')
}

const htmlEscapes: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&#34;',
  "'": '&#39;',
}

export function htmlEscape(text: string): string {
  return text.replace(/[&<>"']/g, (char) => htmlEscapes[char])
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
      errors.New(`net/http: invalid method ${strconv.Quote(method)}`),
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
  parsedURL.Host = parsedURL.Host.replace(/:$/, '')
  const bodyInfo = requestBodyInfo(body, 0n)
  return [
    new Request({
      Method: method,
      URL: parsedURL,
      Proto: 'HTTP/1.1',
      ProtoMajor: 1,
      ProtoMinor: 1,
      Header: new Header(),
      Body: bodyInfo.Body,
      GetBody: bodyInfo.GetBody,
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
  data: url.Values,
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

// ReadRequest reads a request from r, whose body is read from r as needed.
export async function ReadRequest(
  r: reader | $.VarRef<reader> | null,
): Promise<[Request | null, $.GoError]> {
  const b = $.pointerValue<reader>(r)
  const [line, err] = await readLine(b)
  if (err !== null) {
    return [null, err]
  }
  const [req, readErr] = await readRequestAfter(line, b)
  return readErr === null ?
      [req, null]
    : [null, readErr === io.EOF ? io.ErrUnexpectedEOF : readErr]
}

// parseRequestLine returns a request with what its first line says.
export function parseRequestLine(line: string): [Request | null, $.GoError] {
  const [, method, requestURI, proto] =
    /^([^ ]*) ([^ ]*) (.*)$/s.exec(line) ?? []
  if (method === undefined) {
    return [null, badStringError('malformed HTTP request', line)]
  }
  if (!isToken(method)) {
    return [null, badStringError('invalid method', method)]
  }
  const [major, minor, ok] = ParseHTTPVersion(proto)
  if (!ok) {
    return [null, badStringError('malformed HTTP version', proto)]
  }

  // The target of CONNECT is a host and a port, and not a path.
  const justAuthority = method === 'CONNECT' && !requestURI.startsWith('/')
  const [parsed, urlErr] = url.ParseRequestURI(
    justAuthority ? 'http://' + requestURI : requestURI,
  )
  if (urlErr !== null) {
    return [null, urlErr]
  }
  const target = $.pointerValue<url.URL>(parsed)
  if (justAuthority) {
    target.Scheme = ''
  }
  return [
    new Request({
      Method: method,
      URL: target,
      Proto: proto,
      ProtoMajor: major,
      ProtoMinor: minor,
      Host: target.Host,
      RequestURI: requestURI,
    }),
    null,
  ]
}

// readRequestAfter reads the rest of the request that starts with line.
async function readRequestAfter(
  line: string,
  r: reader,
): Promise<[Request | null, $.GoError]> {
  const [req, lineErr] = parseRequestLine(line)
  if (req === null) {
    return [null, lineErr]
  }
  const [header, headerErr] = await readHeader(r)
  if (headerErr !== null) {
    return [null, headerErr]
  }
  if ($.len(header.get('Host') ?? null) > 1) {
    return [null, errors.New('too many Host headers')]
  }
  req.Host ||= Header_Get(header, 'Host')
  Header_Del(header, 'Host')
  fixPragmaCacheControl(header)

  req.Header = header
  req.Close = shouldClose(req.ProtoMajor, req.ProtoMinor, header)
  const err = readTransfer(req, r)
  if (err !== null) {
    return [null, err]
  }
  if (req.isH2Upgrade()) {
    req.ContentLength = -1n
    req.Close = true
  }
  return [req, null]
}

// ReadResponse reads the response to req from r, whose body is read from r as
// needed. Without req, it is that to a GET request.
export async function ReadResponse(
  r: reader | $.VarRef<reader> | null,
  req: Request | $.VarRef<Request> | null,
): Promise<[Response | null, $.GoError]> {
  const b = $.pointerValue<reader>(r)
  const [line, err] = await readLine(b)
  if (err !== null) {
    return [null, err === io.EOF ? io.ErrUnexpectedEOF : err]
  }
  const space = line.indexOf(' ')
  if (space < 0) {
    return [null, badStringError('malformed HTTP response', line)]
  }
  const proto = line.slice(0, space)
  const status = line.slice(space).replace(/^ +/, '')
  const code = status.split(' ', 1)[0]
  if (!/^(\d{3}|\+\d\d)$/.test(code)) {
    return [null, badStringError('malformed HTTP status code', code)]
  }
  const [major, minor, ok] = ParseHTTPVersion(proto)
  if (!ok) {
    return [null, badStringError('malformed HTTP version', proto)]
  }

  const [header, headerErr] = await readHeader(b)
  if (headerErr !== null) {
    return [null, headerErr === io.EOF ? io.ErrUnexpectedEOF : headerErr]
  }
  fixPragmaCacheControl(header)
  const resp = new Response({
    Status: status,
    StatusCode: Number(code),
    Proto: proto,
    ProtoMajor: major,
    ProtoMinor: minor,
    Header: header,
    Request: req,
  })
  const transferErr = readTransfer(resp, b)
  return transferErr === null ? [resp, null] : [null, transferErr]
}

// writtenByRequest holds the fields that writeRequest writes by itself.
const writtenByRequest = new Map([
  ['Host', true],
  ['User-Agent', true],
  ['Content-Length', true],
  ['Transfer-Encoding', true],
  ['Trailer', true],
])

// writeRequest writes req and closes its body.
async function writeRequest(
  req: Request,
  w: Exclude<io.Writer, null>,
  usingProxy: boolean,
  extraHeader = '',
): Promise<$.GoError> {
  const [writer, err] = await writeRequestHeader(
    req,
    w,
    usingProxy,
    extraHeader,
  )
  if (writer === null) {
    const closeErr = (await req.Body?.Close()) ?? null
    return err ?? closeErr
  }
  return await writer.writeBody(w)
}

// writeRequestHeader writes all of req but its body, and returns the writer
// for that.
async function writeRequestHeader(
  req: Request,
  w: Exclude<io.Writer, null>,
  usingProxy: boolean,
  extraHeader: string,
): Promise<[transferWriter | null, $.GoError]> {
  if (req.Host === '' && req.URL === null) {
    return [
      null,
      errors.New('http: Request.Write on Request with no Host or URL set'),
    ]
  }
  let host = req.Host || req.URL.Host
  if (!/^[!$%&'()*+,\-.:;=[\]_~0-9A-Za-z]*$/.test(host)) {
    if (usingProxy) {
      return [null, errors.New('http: invalid Host header')]
    }
    host = ''
  }
  host = host.replace(/^(\[[^\]]*)%[^\]]*(\].*)$/, '$1$2')

  let target = req.URL.RequestURI()
  if (usingProxy && req.URL.Scheme !== '' && req.URL.Opaque === '') {
    target = `${req.URL.Scheme}://${host}${target}`
  } else if (req.Method === 'CONNECT' && req.URL.Path === '') {
    target = req.URL.Opaque || host
  }
  // eslint-disable-next-line no-control-regex
  if (/[\x00-\x1f\x7f]/.test(target)) {
    return [
      null,
      errors.New("net/http: can't write control character in Request.URL"),
    ]
  }

  const agent = $.asArray(
    req.Header?.has('User-Agent') ?
      (req.Header.get('User-Agent') ?? null)
    : $.arrayToSlice(['Go-http-client/1.1']),
  )[0]
  let text = `${req.Method || MethodGet} ${target} HTTP/1.1\r\nHost: ${host}\r\n`
  if (agent) {
    text += `User-Agent: ${agent.replace(/[\r\n]/g, ' ').trim()}\r\n`
  }

  const [writer, transferErr] = await transferWriter.create(req)
  if (writer === null) {
    return [null, transferErr]
  }
  const err =
    (await writeString(w, text)) ??
    (await writer.writeHeader(w)) ??
    (await Header_WriteSubset(req.Header, w, writtenByRequest)) ??
    (await writeString(w, extraHeader + '\r\n'))
  return err === null ? [writer, null] : [null, err]
}

// writtenByResponse holds the fields that writeResponse writes by itself.
const writtenByResponse = new Map([
  ['Content-Length', true],
  ['Transfer-Encoding', true],
  ['Trailer', true],
])

// writeResponse writes resp and closes its body.
async function writeResponse(
  resp: Response,
  w: Exclude<io.Writer, null>,
): Promise<$.GoError> {
  const code = String(resp.StatusCode)
  const text =
    resp.Status === '' ? StatusText(resp.StatusCode) || `status code ${code}`
    : resp.Status.startsWith(code + ' ') ? resp.Status.slice(code.length + 1)
    : resp.Status
  let err = await writeString(
    w,
    `HTTP/${resp.ProtoMajor}.${resp.ProtoMinor} ${code.padStart(3, '0')} ${text}\r\n`,
  )
  if (err !== null) {
    return err
  }

  // A length of 0 with a body can mean that it is not known, so read a byte.
  const sent = resp.clone()
  if (sent.ContentLength === 0n && sent.Body !== null) {
    const body = sent.Body
    const first = new Uint8Array(1)
    const [n, readErr] = await body.Read(first)
    if (readErr !== null && readErr !== io.EOF) {
      return readErr
    }
    if (n === 0) {
      sent.Body = NoBody
    } else {
      const rest = new restReader(first, readErr, body)
      sent.ContentLength = -1n
      sent.Body = { Read: (p) => rest.Read(p), Close: () => body.Close() }
    }
  }

  // Without a length or chunks, the body ends with the connection.
  const chunked = $.asArray(sent.TransferEncoding)[0] === 'chunked'
  if (
    sent.ContentLength === -1n &&
    !chunked &&
    !sent.Uncompressed &&
    sent.ProtoAtLeast(1, 1)
  ) {
    sent.Close = true
  }

  const [writer, transferErr] = await transferWriter.create(sent)
  if (writer === null) {
    return transferErr
  }
  err =
    (await writer.writeHeader(w)) ??
    (await Header_WriteSubset(resp.Header, w, writtenByResponse))
  if (err !== null) {
    return err
  }
  const empty =
    sent.ContentLength === 0n &&
    !chunked &&
    !writer.sendsLength() &&
    bodyAllowedForStatus(resp.StatusCode)
  return (
    (await writeString(w, empty ? 'Content-Length: 0\r\n\r\n' : '\r\n')) ??
    (await writer.writeBody(w))
  )
}
