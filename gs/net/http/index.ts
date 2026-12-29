import * as $ from '@goscript/builtin/index.js'
import * as bytes from '@goscript/bytes/index.js'
import * as context from '@goscript/context/index.js'
import * as errors from '@goscript/errors/index.js'
import * as fs from '@goscript/io/fs/fs.js'
import * as url from '@goscript/net/url/index.js'
import * as time from '@goscript/time/index.js'

import { FS, FileServer, type FileSystem } from './fileserver.js'
import {
  cleanPath,
  exactMatch,
  parsePattern,
  RoutingTree,
  type Leaf,
  type Pattern,
} from './pattern.js'
import {
  ErrHandlerTimeout,
  ErrNotSupported,
  ErrServerClosed,
  Header,
  Header_Get,
  Header_Set,
  MethodConnect,
  MethodGet,
  MethodHead,
  MethodOptions,
  StatusBadRequest,
  StatusForbidden,
  StatusMethodNotAllowed,
  StatusOK,
  StatusServiceUnavailable,
  StatusTemporaryRedirect,
  StatusText,
  errCrossOriginRequest,
  errCrossOriginRequestFromOldBrowser,
  type ConnState,
  type ResponseWriter,
  urlFromEscaped,
} from './wire.js'
import {
  Error,
  HTTP2Config,
  NotFound,
  Protocols,
  Redirect,
  Request,
  Response,
  memoryResponseWriter,
  type Handler,
  type HandlerFunc,
  type RoundTripper,
  type maybePromise,
} from './client.js'
export {
  FS,
  FileServer,
  FileServerFS,
  ServeContent,
  ServeFile,
  ServeFileFS,
} from './fileserver.js'
export type { File, FileSystem } from './fileserver.js'
export { Cookie, ParseCookie, ParseSetCookie, SetCookie } from './cookie.js'
export { bodyAllowedForStatus, ParseHTTPVersion } from './transfer.js'
export {
  readCloserForBody,
  CanonicalHeaderKey,
  DefaultMaxHeaderBytes,
  DefaultMaxIdleConnsPerHost,
  DetectContentType,
  ErrAbortHandler,
  ErrBodyNotAllowed,
  ErrBodyReadAfterClose,
  ErrContentLength,
  ErrHandlerTimeout,
  ErrHeaderTooLong,
  ErrHijacked,
  ErrLineTooLong,
  ErrMissingBoundary,
  ErrMissingContentLength,
  ErrMissingFile,
  ErrNoCookie,
  ErrNoLocation,
  ErrNotMultipart,
  ErrNotSupported,
  ErrSchemeMismatch,
  ErrServerClosed,
  ErrShortBody,
  ErrSkipAltProtocol,
  ErrUnexpectedTrailer,
  ErrUseLastResponse,
  ErrWriteAfterFlush,
  Header,
  Header_Add,
  Header_Clone,
  Header_Del,
  Header_Get,
  Header_Set,
  Header_Values,
  Header_Write,
  Header_WriteSubset,
  Header__get,
  Header_has,
  Header_sortedKeyValues,
  Header_write,
  Header_writeSubset,
  LocalAddrContextKey,
  MaxBytesError,
  MethodConnect,
  MethodDelete,
  MethodGet,
  MethodHead,
  MethodOptions,
  MethodPatch,
  MethodPost,
  MethodPut,
  MethodTrace,
  NoBody,
  ParseTime,
  ProtocolError,
  SameSiteDefaultMode,
  SameSiteLaxMode,
  SameSiteNoneMode,
  SameSiteStrictMode,
  ServerContextKey,
  StateActive,
  StateClosed,
  StateHijacked,
  StateIdle,
  StateNew,
  StatusAccepted,
  StatusAlreadyReported,
  StatusBadGateway,
  StatusBadRequest,
  StatusConflict,
  StatusContinue,
  StatusCreated,
  StatusEarlyHints,
  StatusExpectationFailed,
  StatusFailedDependency,
  StatusForbidden,
  StatusFound,
  StatusGatewayTimeout,
  StatusGone,
  StatusHTTPVersionNotSupported,
  StatusIMUsed,
  StatusInsufficientStorage,
  StatusInternalServerError,
  StatusLengthRequired,
  StatusLocked,
  StatusLoopDetected,
  StatusMethodNotAllowed,
  StatusMisdirectedRequest,
  StatusMovedPermanently,
  StatusMultiStatus,
  StatusMultipleChoices,
  StatusNetworkAuthenticationRequired,
  StatusNoContent,
  StatusNonAuthoritativeInfo,
  StatusNotAcceptable,
  StatusNotExtended,
  StatusNotFound,
  StatusNotImplemented,
  StatusNotModified,
  StatusOK,
  StatusPartialContent,
  StatusPaymentRequired,
  StatusPermanentRedirect,
  StatusPreconditionFailed,
  StatusPreconditionRequired,
  StatusProcessing,
  StatusProxyAuthRequired,
  StatusRequestEntityTooLarge,
  StatusRequestHeaderFieldsTooLarge,
  StatusRequestTimeout,
  StatusRequestURITooLong,
  StatusRequestedRangeNotSatisfiable,
  StatusResetContent,
  StatusSeeOther,
  StatusServiceUnavailable,
  StatusSwitchingProtocols,
  StatusTeapot,
  StatusTemporaryRedirect,
  StatusText,
  StatusTooEarly,
  StatusTooManyRequests,
  StatusUnauthorized,
  StatusUnavailableForLegalReasons,
  StatusUnprocessableEntity,
  StatusUnsupportedMediaType,
  StatusUpgradeRequired,
  StatusUseProxy,
  StatusVariantAlsoNegotiates,
  TimeFormat,
  TrailerPrefix,
} from './wire.js'
export type {
  CloseNotifier,
  ConnState,
  CookieJar,
  Dir,
  ResponseWriter,
  SameSite,
} from './wire.js'
export {
  Client,
  ClientConn,
  DefaultClient,
  DefaultTransport,
  __goscript_set_DefaultClient,
  __goscript_set_DefaultTransport,
  Error,
  Get,
  HTTP2Config,
  HandlerFunc_ServeHTTP,
  Head,
  MaxBytesReader,
  NewRequest,
  NewRequestWithContext,
  NotFound,
  Post,
  PostForm,
  Protocols,
  ProxyFromEnvironment,
  ProxyURL,
  ReadRequest,
  ReadResponse,
  Redirect,
  RegisterInProcessServer,
  Request,
  Response,
  Transport,
  UnregisterInProcessServer,
  handlerRoundTrip,
  parseRequestLine,
} from './client.js'
export type { Handler, HandlerFunc, RoundTripper } from './client.js'

class fileTransport implements RoundTripper {
  constructor(private root: FileSystem | null) {}

  public async RoundTrip(
    req: Request | $.VarRef<Request> | null,
  ): Promise<[Response | null, $.GoError]> {
    const request = $.pointerValue<Request | null>(req)
    const recorder = new memoryResponseWriter()
    let closeErr: $.GoError | undefined
    try {
      await FileServer(this.root).ServeHTTP(recorder, request)
    } finally {
      closeErr = (await request?.Body?.Close?.()) ?? null
    }
    if (closeErr != null) {
      return [null, closeErr]
    }
    return [recorder.Result(), null]
  }
}

export function NewFileTransport(root: FileSystem | null): RoundTripper {
  return new fileTransport(root)
}

export function NewFileTransportFS(fsys: fs.FS): RoundTripper {
  return NewFileTransport(FS(fsys))
}

export class CrossOriginProtection {
  private denyHandler: Handler | null = null
  private trustedOrigins = new Set<string>()
  private bypassPatterns: string[] = []

  public AddInsecureBypassPattern(pattern: string): void {
    this.bypassPatterns.push(pattern)
  }

  public AddTrustedOrigin(origin: string): $.GoError {
    if (!/^[A-Za-z][A-Za-z0-9+.-]*:\/\/[^/?#]+$/.test(origin)) {
      return $.newError(`invalid origin "${origin}"`)
    }
    try {
      const parsed = new URL(origin)
      if (parsed.protocol === '' || parsed.host === '') {
        return $.newError(`invalid origin "${origin}"`)
      }
    } catch (err) {
      return $.newError(`invalid origin "${origin}": ${String(err)}`)
    }
    this.trustedOrigins.add(origin)
    return null
  }

  public Check(r: Request | $.VarRef<Request> | null): $.GoError {
    const req = $.pointerValue<Request | null>(r)
    if (req == null) {
      return errCrossOriginRequest
    }
    switch (req.Method) {
      case MethodGet:
      case MethodHead:
      case MethodOptions:
        return null
    }

    switch (Header_Get(req.Header, 'Sec-Fetch-Site')) {
      case '':
        break
      case 'same-origin':
      case 'none':
        return null
      default:
        if (this.isRequestExempt(req)) {
          return null
        }
        return errCrossOriginRequest
    }

    const origin = Header_Get(req.Header, 'Origin')
    if (origin === '') {
      return null
    }
    if (originHost(origin) === req.Host) {
      return null
    }
    if (this.isRequestExempt(req)) {
      return null
    }
    return errCrossOriginRequestFromOldBrowser
  }

  public Handler(handler: Handler | null): Handler {
    return {
      ServeHTTP: async (w, r) => {
        const err = this.Check(r)
        if (err != null) {
          const deny = this.denyHandler
          if (deny != null) {
            return deny.ServeHTTP(w, r)
          }
          await Error(w, await err.Error(), StatusForbidden)
          return
        }
        return handler?.ServeHTTP(w, r)
      },
    }
  }

  public SetDenyHandler(handler: Handler | null): void {
    this.denyHandler = handler
  }

  private isRequestExempt(req: Request): boolean {
    for (const pattern of this.bypassPatterns) {
      if (bypassPatternMatches(pattern, req)) {
        return true
      }
    }
    const origin = Header_Get(req.Header, 'Origin')
    return origin !== '' && this.trustedOrigins.has(origin)
  }
}

export function NewCrossOriginProtection(): CrossOriginProtection {
  return new CrossOriginProtection()
}

function originHost(origin: string): string {
  try {
    return new URL(origin).host
  } catch {
    return ''
  }
}

function bypassPatternMatches(pattern: string, req: Request): boolean {
  let method = ''
  let pathPattern = pattern
  const space = pattern.indexOf(' ')
  if (space > 0) {
    method = pattern.slice(0, space)
    pathPattern = pattern.slice(space + 1)
  }
  if (method !== '' && method !== req.Method) {
    return false
  }
  const path = req.URL?.Path ?? ''
  if (pathPattern.includes('{')) {
    return wildcardPatternMatches(pathPattern, path)
  }
  if (pathPattern.endsWith('/')) {
    return path === pathPattern || path.startsWith(pathPattern)
  }
  return path === pathPattern
}

function wildcardPatternMatches(pattern: string, path: string): boolean {
  const patternParts = pattern.split('/').filter((part) => part !== '')
  const pathParts = path.split('/').filter((part) => part !== '')
  if (patternParts.length !== pathParts.length) {
    return false
  }
  for (let i = 0; i < patternParts.length; i++) {
    if (/^\{[^}]+\}$/.test(patternParts[i])) {
      continue
    }
    if (patternParts[i] !== pathParts[i]) {
      return false
    }
  }
  return true
}

export class Server {
  public Addr = ''
  public BaseContext:
    | ((listener: any) => maybePromise<context.Context>)
    | null = null
  public ConnContext:
    | ((ctx: context.Context, conn: any) => maybePromise<context.Context>)
    | null = null
  public Handler: Handler | null = null
  public DisableGeneralOptionsHandler = false
  public DisableClientPriority = false
  public TLSConfig: any = null
  public ReadTimeout: time.Duration = 0n
  public ReadHeaderTimeout: time.Duration = 0n
  public WriteTimeout: time.Duration = 0n
  public IdleTimeout: time.Duration = 0n
  public MaxHeaderBytes = 0
  public MaxHeaderValueCount = 0
  public TLSNextProto: Map<string, any> | null = null
  public ConnState: ((conn: any, state: ConnState) => void) | null = null
  public ErrorLog: any = null
  public HTTP2: HTTP2Config | $.VarRef<HTTP2Config> | null = null
  public Protocols: Protocols | $.VarRef<Protocols> | null = null
  private closed = false

  constructor(init?: Partial<Server>) {
    Object.assign(this, init)
  }

  public ListenAndServe(): $.GoError {
    if (this.closed) {
      return ErrServerClosed
    }
    return errors.New(
      'net/http: Server.ListenAndServe is not implemented in GoScript',
    )
  }

  public ListenAndServeTLS(_certFile: string, _keyFile: string): $.GoError {
    if (this.closed) {
      return ErrServerClosed
    }
    return errors.New(
      'net/http: Server.ListenAndServeTLS is not implemented in GoScript',
    )
  }

  public Close(): $.GoError {
    this.closed = true
    return null
  }

  public Shutdown(_ctx: context.Context): $.GoError {
    this.closed = true
    return null
  }

  public Serve(_listener: any): $.GoError {
    return ErrNotSupported
  }

  public ServeTLS(
    _listener: any,
    _certFile: string,
    _keyFile: string,
  ): $.GoError {
    return ErrNotSupported
  }

  public ServeHTTP(
    w: ResponseWriter | null,
    r: Request | $.VarRef<Request> | null,
  ): void | Promise<void> {
    return (this.Handler ?? DefaultServeMux).ServeHTTP(w, r)
  }

  public RegisterOnShutdown(_f: (() => void) | null): void {}

  public SetKeepAlivesEnabled(_v: boolean): void {}
}

export function ListenAndServe(
  _addr: string,
  _handler: Handler | null,
): $.GoError {
  return ErrNotSupported
}

export function ListenAndServeTLS(
  _addr: string,
  _certFile: string,
  _keyFile: string,
  _handler: Handler | null,
): $.GoError {
  return ErrNotSupported
}

export function Serve(_listener: any, _handler: Handler | null): $.GoError {
  return ErrNotSupported
}

export function ServeTLS(
  _listener: any,
  _handler: Handler | null,
  _certFile: string,
  _keyFile: string,
): $.GoError {
  return ErrNotSupported
}

export class PushOptions {
  public Method = ''
  public Header: Header = null

  constructor(init?: Partial<PushOptions>) {
    Object.assign(this, init)
  }
}

export interface Flusher {
  Flush(): void
}

export interface Hijacker {
  Hijack(): [any, any, $.GoError]
}

export interface Pusher {
  Push(
    target: string,
    opts: PushOptions | $.VarRef<PushOptions> | null,
  ): $.GoError
}

export class ResponseController {
  public rw: ResponseWriter | null

  constructor(rw: ResponseWriter | null) {
    this.rw = rw
  }

  public Flush(): $.GoError {
    const flusher = this.rw as (Flusher & ResponseWriter) | null
    flusher?.Flush?.()
    return null
  }

  public Hijack(): [any, any, $.GoError] {
    return [null, null, ErrNotSupported]
  }

  public SetReadDeadline(_deadline: time.Time): $.GoError {
    return ErrNotSupported
  }

  public SetWriteDeadline(_deadline: time.Time): $.GoError {
    return ErrNotSupported
  }

  public EnableFullDuplex(): $.GoError {
    return ErrNotSupported
  }
}

export function NewResponseController(
  rw: ResponseWriter | null,
): ResponseController {
  return new ResponseController(rw)
}

/**
 * ServeMux routes requests to the handler of the most specific registered
 * pattern. A pattern is "[METHOD] [HOST]/[PATH]", where PATH segments are
 * literals or the wildcards "{name}", "{name...}", and "{$}". A path ending in
 * "/" matches its whole subtree. Registering a pattern that is invalid or that
 * conflicts with a registered pattern panics.
 */
export class ServeMux implements Handler {
  private tree = new RoutingTree<Handler>()
  private patterns: Pattern[] = []

  public Handle(pattern: string, handler: Handler | null): void {
    this.register(pattern, handler)
  }

  public HandleFunc(pattern: string, handler: HandlerFunc | null): void {
    this.register(pattern, handler == null ? null : { ServeHTTP: handler })
  }

  /**
   * Handler returns the handler for the request and the pattern that matched
   * it. For a request that needs a redirect, it returns the redirect handler
   * and the path that will match after the redirect. For an unmatched request
   * it returns the not found or method not allowed handler and no pattern.
   */
  public Handler(r: Request | $.VarRef<Request> | null): [Handler, string] {
    const [handler, pattern] = this.findHandler(
      $.pointerValue<Request>(r) as Request,
    )
    return [handler, pattern]
  }

  public async ServeHTTP(
    w: ResponseWriter | null,
    r: Request | $.VarRef<Request> | null,
  ): Promise<void> {
    // Reject the server-wide OPTIONS target, which no pattern routes.
    const req = $.pointerValue<Request>(r) as Request
    if (req.RequestURI === '*') {
      if (req.ProtoAtLeast(1, 1)) {
        Header_Set((await w?.Header()) as Header, 'Connection', 'close')
      }
      await w?.WriteHeader(StatusBadRequest)
      return
    }

    // Record the match on the request for Pattern and PathValue, then dispatch.
    const [handler, pattern, pat, matches] = this.findHandler(req)
    req.setPatternMatch(pattern, pat, matches)
    await handler.ServeHTTP(w, r)
  }

  // register adds the handler for the pattern, panicking when the pattern is
  // invalid or conflicts with a registered pattern.
  private register(patstr: string, handler: Handler | null): void {
    // Reject an empty pattern and a missing handler.
    if (patstr === '') {
      $.panic(errors.New('http: invalid pattern'))
    }
    if (handler == null) {
      $.panic(errors.New('http: nil handler'))
    }

    // Reject a pattern that is invalid or that matches some request as
    // specifically as a registered pattern.
    const pat = parsePattern(patstr)
    for (const other of this.patterns) {
      if (pat.conflictsWith(other)) {
        $.panic(
          errors.New(
            `pattern "${pat.str}" conflicts with pattern "${other.str}":\n${pat.describeConflict(other)}`,
          ),
        )
      }
    }

    // Route requests to the handler from now on.
    this.tree.addPattern(pat, handler)
    this.patterns.push(pat)
  }

  // findHandler finds the handler for the request, the pattern string and
  // pattern that matched, and the values of the pattern's wildcards.
  private findHandler(r: Request): [Handler, string, Pattern | null, string[]] {
    // Take the path as sent, which keeps encoded slashes distinct.
    const reqURL = r.URL
    const escaped = reqURL.EscapedPath()

    // CONNECT requests are not canonicalized, but a missing trailing slash
    // still redirects.
    if (r.Method === MethodConnect) {
      const [, , redirect] = this.matchOrRedirect(
        reqURL.Host,
        r.Method,
        escaped,
        reqURL,
      )
      if (redirect != null) {
        return [
          RedirectHandler(redirect.String(), StatusTemporaryRedirect),
          redirect.Path,
          null,
          [],
        ]
      }
      const [leaf, matches] = this.matchOrRedirect(
        r.Host,
        r.Method,
        escaped,
        null,
      )
      return this.matchedHandler(leaf, matches, reqURL.Host, escaped)
    }

    // Match the cleaned path against the host without its port, redirecting
    // to the trailing-slash form of a subtree root or to the cleaned path.
    const host = stripHostPort(r.Host)
    const cleaned = cleanPath(escaped)
    const [leaf, matches, redirect] = this.matchOrRedirect(
      host,
      r.Method,
      cleaned,
      reqURL,
    )
    const target =
      redirect ??
      (cleaned === escaped ? null : urlFromEscaped(cleaned, reqURL.RawQuery))
    if (target != null) {
      return [
        RedirectHandler(target.String(), StatusTemporaryRedirect),
        leaf?.pattern.str ?? '',
        null,
        [],
      ]
    }
    return this.matchedHandler(leaf, matches, host, cleaned)
  }

  // matchedHandler returns the handler of the matched leaf, or, for a request
  // that matched nothing, the method not allowed handler when a pattern would
  // match the path with another method and the not found handler otherwise.
  private matchedHandler(
    leaf: Leaf<Handler> | null,
    matches: string[],
    host: string,
    reqPath: string,
  ): [Handler, string, Pattern | null, string[]] {
    // Dispatch to the handler of the matched pattern.
    if (leaf != null) {
      return [leaf.handler, leaf.pattern.str, leaf.pattern, matches]
    }

    // Collect the methods that would match the path, or its trailing-slash
    // form, which a redirect could reach.
    const methods = new Set<string>()
    this.tree.matchingMethods(host, reqPath, methods)
    if (!reqPath.endsWith('/')) {
      this.tree.matchingMethods(host, reqPath + '/', methods)
    }

    // Answer Not Found when no method matches, and Method Not Allowed otherwise.
    if (methods.size === 0) {
      return [NotFoundHandler(), '', null, []]
    }
    return [methodNotAllowedHandler([...methods].sort()), '', null, []]
  }

  // matchOrRedirect matches the host, method, and escaped path. When url is
  // not null and the path has no exact match, it retries with a trailing
  // slash and returns the URL to redirect to if that matches exactly.
  private matchOrRedirect(
    host: string,
    method: string,
    reqPath: string,
    target: url.URL | null,
  ): [Leaf<Handler> | null, string[], url.URL | null] {
    // Stop at an exact match, or when no trailing-slash redirect applies.
    const [leaf, matches] = this.tree.match(host, method, reqPath)
    if (
      exactMatch(leaf, reqPath) ||
      target == null ||
      reqPath === '' ||
      reqPath.endsWith('/')
    ) {
      return [leaf, matches, null]
    }

    // Redirect a subtree root to its trailing-slash form.
    const slashed = reqPath + '/'
    const [slashedLeaf] = this.tree.match(host, method, slashed)
    if (exactMatch(slashedLeaf, slashed)) {
      return [slashedLeaf, [], urlFromEscaped(slashed, target.RawQuery)]
    }
    return [leaf, matches, null]
  }
}

// methodNotAllowedHandler responds 405 and lists the allowed methods.
function methodNotAllowedHandler(allowed: string[]): Handler {
  return {
    async ServeHTTP(w) {
      const header = await w?.Header()
      if (header != null) {
        Header_Set(header, 'Allow', allowed.join(', '))
      }
      await Error(w, StatusText(StatusMethodNotAllowed), StatusMethodNotAllowed)
    },
  }
}

// stripHostPort returns the host without its ":port" suffix.
function stripHostPort(hostport: string): string {
  const match = /^(?:\[([^\]]*)\]|([^:[\]]*)):\d*$/.exec(hostport)
  return match == null ? hostport : (match[1] ?? match[2] ?? hostport)
}

export let DefaultServeMux = new ServeMux()

export function __goscript_set_DefaultServeMux(
  value: ServeMux | $.VarRef<ServeMux> | null,
): void {
  DefaultServeMux = $.pointerValueOrNil(value) as ServeMux
}

export function NewServeMux(): ServeMux {
  return new ServeMux()
}

export function Handle(pattern: string, handler: Handler | null): void {
  DefaultServeMux.Handle(pattern, handler)
}

export function HandleFunc(pattern: string, handler: HandlerFunc | null): void {
  DefaultServeMux.HandleFunc(pattern, handler)
}

export function StripPrefix(prefix: string, handler: Handler | null): Handler {
  if (prefix === '') {
    return handler ?? NotFoundHandler()
  }
  return {
    async ServeHTTP(w, r) {
      // Strip the prefix from the path and the escaped path of a request copy.
      const req = $.pointerValue<Request | null>(r)
      const target = req?.URL
      if (
        req != null &&
        target != null &&
        target.Path.startsWith(prefix) &&
        (target.RawPath === '' || target.RawPath.startsWith(prefix))
      ) {
        const reqCopy = req.Clone(req.Context())
        reqCopy.URL.Path = target.Path.slice(prefix.length)
        reqCopy.URL.RawPath = target.RawPath.slice(prefix.length)
        return handler?.ServeHTTP(w, reqCopy)
      }
      await NotFound(w, req)
    },
  }
}

export function AllowQuerySemicolons(handler: Handler | null): Handler {
  const target = handler ?? NotFoundHandler()
  return {
    ServeHTTP(w, r) {
      const req = $.pointerValue<Request | null>(r)
      if (req?.URL?.RawQuery.includes(';') === true) {
        const reqCopy = req.Clone(req.Context())
        reqCopy.URL.RawQuery = req.URL.RawQuery.replaceAll(';', '&')
        return target.ServeHTTP(w, reqCopy)
      }
      return target.ServeHTTP(w, r)
    },
  }
}

export function MaxBytesHandler(handler: Handler | null, n: bigint): Handler {
  return {
    ServeHTTP(w, r) {
      const req = $.pointerValue<Request | null>(r)
      const wrappedReq = req != null ? req.withBodyLimit(w, n) : req
      return handler?.ServeHTTP(w, wrappedReq)
    },
  }
}

export function NotFoundHandler(): Handler {
  return { ServeHTTP: NotFound }
}

export function RedirectHandler(url: string, code: number): Handler {
  return {
    ServeHTTP(w, r) {
      return Redirect(w, r, url, code)
    },
  }
}

// TimeoutHandler runs handler for at most dt. It keeps the response until the
// handler ends, and answers with msg and status 503 if that takes too long.
export function TimeoutHandler(
  handler: Handler | null,
  dt: time.Duration,
  msg: string,
): Handler {
  const page =
    msg !== '' ? msg : (
      '<html><head><title>Timeout</title></head><body><h1>Timeout</h1></body></html>'
    )
  return {
    async ServeHTTP(w, r) {
      const req = $.pointerValue<Request>(r)
      const [ctx, cancel] = context.WithTimeout(req.Context(), dt)
      const response = new timeoutWriter()
      let stop = (): void => {}
      try {
        const ended = Promise.resolve(
          handler!.ServeHTTP(response, req.WithContext(ctx)),
        ).then(() => true)
        const late = new Promise<boolean>((resolve) => {
          stop = context.AfterFunc(ctx, () => resolve(false))
        })
        if (await Promise.race([ended, late])) {
          const header = await w!.Header()
          for (const [key, values] of $.pointerValue<Map<string, any>>(
            response.Header() as never,
          )) {
            $.mapSet(header as never, key, values)
          }
          await w!.WriteHeader(response.code || StatusOK)
          await w!.Write(response.bytes())
          return
        }
        ended.catch(() => {})
        await w!.WriteHeader(StatusServiceUnavailable)
        response.err = ctx!.Err()
        if (response.err === context.DeadlineExceeded) {
          response.err = ErrHandlerTimeout
          await w!.Write($.stringToBytes(page))
        }
      } finally {
        stop()
        cancel!()
      }
    },
  }
}

// timeoutWriter keeps the response of the handler of a TimeoutHandler.
class timeoutWriter implements ResponseWriter {
  public code = 0
  public err: $.GoError = null
  private readonly header = new Header()
  private readonly body = new bytes.Buffer()

  public Header(): Header {
    return this.header
  }

  public Write(p: $.Slice<number>): [number, $.GoError] {
    if (this.err !== null) {
      return [0, this.err]
    }
    this.WriteHeader(StatusOK)
    return this.body.Write(p)
  }

  public WriteHeader(code: number): void {
    if (this.err === null && this.code === 0) {
      this.code = code
    }
  }

  public bytes(): $.Bytes {
    return this.body.Bytes()
  }
}

export * from './stubs.gs.js'
