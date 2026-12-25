import * as $ from '@goscript/builtin/index.js'
import * as context from '@goscript/context/index.js'
import * as errors from '@goscript/errors/index.js'
import * as fs from '@goscript/io/fs/fs.js'
import * as io from '@goscript/io/index.js'
import * as mime from '@goscript/mime/index.js'
import * as url from '@goscript/net/url/index.js'
import * as path from '@goscript/path/index.js'
import * as time from '@goscript/time/index.js'

import {
  cleanPath,
  exactMatch,
  parsePattern,
  RoutingTree,
  type Leaf,
  type Pattern,
} from './pattern.js'
import {
  DetectContentType,
  ErrNotSupported,
  Header,
  Header_Get,
  Header_Set,
  Header_has,
  MethodConnect,
  MethodGet,
  MethodHead,
  MethodOptions,
  StatusBadRequest,
  StatusForbidden,
  StatusInternalServerError,
  StatusMethodNotAllowed,
  StatusMovedPermanently,
  StatusOK,
  StatusPartialContent,
  StatusRequestedRangeNotSatisfiable,
  StatusServiceUnavailable,
  StatusTemporaryRedirect,
  StatusText,
  errCrossOriginRequest,
  errCrossOriginRequestFromOldBrowser,
  parseHTTPRange,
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
  CanonicalHeaderKey,
  Cookie,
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
  ParseCookie,
  ParseHTTPVersion,
  ParseSetCookie,
  ParseTime,
  ProtocolError,
  SameSiteDefaultMode,
  SameSiteLaxMode,
  SameSiteNoneMode,
  SameSiteStrictMode,
  ServerContextKey,
  SetCookie,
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

export interface FileSystem {
  Open(name: string): maybePromise<[File | null, $.GoError]>
}

export interface File extends io.Closer, io.Reader, io.Seeker {
  Readdir(count: number): maybePromise<[$.Slice<fs.FileInfo> | null, $.GoError]>
  Stat(): maybePromise<[fs.FileInfo | null, $.GoError]>
}

interface fileServerFileSystem {
  Open(name: string): maybePromise<[fileServerFile | null, $.GoError]>
}

interface fileServerFile {
  Close(): maybePromise<$.GoError>
  Read(p: $.Bytes): maybePromise<[number, $.GoError]>
  Seek(offset: bigint, whence: number): maybePromise<[bigint, $.GoError]>
  Readdir(count: number): maybePromise<[$.Slice<fs.FileInfo> | null, $.GoError]>
  Stat(): maybePromise<[fs.FileInfo | null, $.GoError]>
}

export function FS(fsys: fs.FS): FileSystem {
  return {
    async Open(name: string): Promise<[File | null, $.GoError]> {
      const cleaned = cleanFileServerPath(name)
      const [file, err] = (await fsys?.Open(cleaned)) ?? [null, fs.ErrInvalid]
      if (err != null || file == null) {
        return [null, err]
      }
      return [httpFileFromFSFile(file), null]
    },
  }
}

function httpFileFromFSFile(file: Exclude<fs.File, null>): File {
  const seek = (file as Partial<io.Seeker>).Seek
  const readdir = (
    file as { Readdir?: (count: number) => [$.Slice<fs.FileInfo>, $.GoError] }
  ).Readdir
  return {
    Read: (p) =>
      file.Read(p instanceof Uint8Array ? p : Uint8Array.from(p ?? [])),
    Close: () => file.Close(),
    Stat: () => file.Stat(),
    Seek:
      seek == null ?
        () => [0n, errors.New('net/http: file does not support seek')]
      : seek.bind(file),
    Readdir: readdir == null ? () => [null, io.EOF] : readdir.bind(file),
  }
}

// FileServer serves files and directories with paths relative to its mounted root.
export function FileServer(root: fileServerFileSystem | null): Handler {
  return {
    async ServeHTTP(w, r): Promise<void> {
      const req = $.pointerValue<Request | null>(r)
      if (w == null || req == null) {
        return
      }
      if (req.Method !== MethodGet && req.Method !== MethodHead) {
        await Error(w, 'method not allowed', StatusMethodNotAllowed)
        return
      }
      const requestPath = req.URL?.Path ?? ''
      if (requestPath.endsWith('/index.html')) {
        await fileServerRedirect(w, req, './')
        return
      }
      const name = cleanFileServerPath(requestPath)
      const [file, err] = (await root?.Open(name)) ?? [null, fs.ErrInvalid]
      if (err != null || file == null) {
        await NotFound(w, req)
        return
      }
      try {
        const [info, statErr] = await file.Stat()
        if (statErr != null) {
          await Error(w, await statErr.Error(), StatusInternalServerError)
          return
        }
        if (info?.IsDir?.() === true) {
          if (!requestPath.endsWith('/')) {
            await fileServerRedirect(w, req, path.Base(requestPath) + '/')
            return
          }
          const [index, indexErr] = (await root?.Open(
            name.replace(/\/$/, '') + '/index.html',
          )) ?? [null, fs.ErrInvalid]
          if (indexErr == null && index != null) {
            try {
              const [indexInfo, statErr] = await index.Stat()
              if (statErr == null && indexInfo != null && !indexInfo.IsDir()) {
                await serveContent(
                  w,
                  req,
                  indexInfo.Name(),
                  index as io.Reader,
                  Number(indexInfo.Size()),
                )
                return
              }
            } finally {
              await index.Close()
            }
          }
          await serveDirectory(w, req, file)
          return
        }
        if (requestPath.endsWith('/')) {
          const base = path.Base(requestPath)
          if (base === '/' || base === '.') {
            await Error(
              w,
              'http: attempting to traverse a non-directory',
              StatusInternalServerError,
            )
          } else {
            await fileServerRedirect(w, req, '../' + base)
          }
          return
        }
        await serveContent(
          w,
          req,
          info?.Name?.() || req.URL?.Path || '',
          file as io.Reader,
          typeof info?.Size === 'function' ? Number(info.Size()) : null,
        )
      } finally {
        await file.Close()
      }
    },
  }
}

// fileServerRedirect preserves relative routing beneath StripPrefix.
async function fileServerRedirect(
  w: ResponseWriter,
  req: Request,
  target: string,
): Promise<void> {
  if (/%2f/i.test(req.URL?.RawPath ?? '')) {
    await NotFound(w, req)
    return
  }
  const query = req.URL?.RawQuery ?? ''
  Header_Set(
    await w.Header(),
    'Location',
    target + (query === '' ? '' : '?' + query),
  )
  await w.WriteHeader(StatusMovedPermanently)
}

// serveDirectory lists directory entries in name order with escaped links.
async function serveDirectory(
  w: ResponseWriter,
  req: Request,
  file: fileServerFile,
): Promise<void> {
  const [entries, err] = await file.Readdir(-1)
  if (err != null) {
    await Error(w, 'Error reading directory', StatusInternalServerError)
    return
  }
  const names = $.asArray(entries)
    .map((entry) => ({
      name: entry!.Name(),
      directory: entry!.IsDir(),
    }))
    .sort((a, b) => $.stringCompare(a.name, b.name))
  let body =
    '<!doctype html>\n<meta name="viewport" content="width=device-width">\n<pre>\n'
  for (const entry of names) {
    const suffix = entry.directory ? '/' : ''
    const href = encodeURIComponent(entry.name).replace(/'/g, '%27') + suffix
    const label = (entry.name + suffix).replace(/[&<>"']/g, (character) => {
      switch (character) {
        case '&':
          return '&amp;'
        case '<':
          return '&lt;'
        case '>':
          return '&gt;'
        case '"':
          return '&#34;'
        default:
          return '&#39;'
      }
    })
    body += `<a href="${href}">${label}</a>\n`
  }
  body += '</pre>\n'
  Header_Set(await w.Header(), 'Content-Type', 'text/html; charset=utf-8')
  await w.WriteHeader(StatusOK)
  if (req.Method !== MethodHead) {
    await w.Write($.stringToBytes(body))
  }
}

export function FileServerFS(fsys: fs.FS): Handler {
  return FileServer(FS(fsys))
}

export async function ServeFile(
  w: ResponseWriter | null,
  r: Request | $.VarRef<Request> | null,
  _name: string,
): Promise<void> {
  const req = $.pointerValue<Request | null>(r)
  if (w == null || req == null) {
    return
  }
  if (req.Method !== MethodGet && req.Method !== MethodHead) {
    await Error(w, 'method not allowed', StatusMethodNotAllowed)
    return
  }
  await NotFound(w, req)
}

export async function ServeFileFS(
  w: ResponseWriter | null,
  r: Request | $.VarRef<Request> | null,
  fsys: fs.FS,
  name: string,
): Promise<void> {
  const req = $.pointerValue<Request | null>(r)
  if (w == null || req == null) {
    return
  }
  if (req.Method !== MethodGet && req.Method !== MethodHead) {
    await Error(w, 'method not allowed', StatusMethodNotAllowed)
    return
  }
  const [file, err] = (await FS(fsys).Open(name)) ?? [null, fs.ErrInvalid]
  if (err != null || file == null) {
    await NotFound(w, req)
    return
  }
  try {
    const [info, statErr] = await file.Stat()
    if (statErr != null) {
      await Error(w, await statErr.Error(), StatusInternalServerError)
      return
    }
    if (info?.IsDir?.() === true) {
      await NotFound(w, req)
      return
    }
    await serveContent(
      w,
      req,
      info?.Name?.() || name,
      file as io.Reader,
      typeof info?.Size === 'function' ? Number(info.Size()) : null,
    )
  } finally {
    await file.Close()
  }
}

function cleanFileServerPath(name: string): string {
  const parts: string[] = []
  for (const part of name.split('?')[0].split('/')) {
    if (part === '' || part === '.') {
      continue
    }
    if (part === '..') {
      parts.pop()
      continue
    }
    parts.push(part)
  }
  return parts.length === 0 ? '.' : parts.join('/')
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
  public Addr: string
  public BaseContext: ((listener: any) => context.Context) | null
  public ConnContext:
    | ((ctx: context.Context, conn: any) => context.Context)
    | null
  public Handler: Handler | null
  public DisableGeneralOptionsHandler: boolean
  public TLSConfig: any
  public ReadTimeout: bigint
  public ReadTimeoutHandler: any
  public ReadHeaderTimeout: bigint
  public WriteTimeout: bigint
  public IdleTimeout: bigint
  public MaxHeaderBytes: number
  public TLSNextProto: Map<string, any> | null
  public ConnState: ((conn: any, state: ConnState) => void) | null
  public ErrorLog: any
  public HTTP2: HTTP2Config | null
  public Protocols: Protocols | null

  constructor(init?: Partial<Server>) {
    this.Addr = init?.Addr ?? ''
    this.BaseContext = init?.BaseContext ?? null
    this.ConnContext = init?.ConnContext ?? null
    this.Handler = init?.Handler ?? null
    this.DisableGeneralOptionsHandler =
      init?.DisableGeneralOptionsHandler ?? false
    this.TLSConfig = init?.TLSConfig ?? null
    this.ReadTimeout = init?.ReadTimeout ?? 0n
    this.ReadTimeoutHandler = (init as any)?.ReadTimeoutHandler ?? null
    this.ReadHeaderTimeout = init?.ReadHeaderTimeout ?? 0n
    this.WriteTimeout = init?.WriteTimeout ?? 0n
    this.IdleTimeout = init?.IdleTimeout ?? 0n
    this.MaxHeaderBytes = init?.MaxHeaderBytes ?? 0
    this.TLSNextProto = init?.TLSNextProto ?? null
    this.ConnState = init?.ConnState ?? null
    this.ErrorLog = init?.ErrorLog ?? null
    this.HTTP2 = init?.HTTP2 ?? null
    this.Protocols = init?.Protocols ?? null
  }

  public ListenAndServe(): $.GoError {
    return errors.New(
      'net/http: Server.ListenAndServe is not implemented in GoScript',
    )
  }

  public ListenAndServeTLS(_certFile: string, _keyFile: string): $.GoError {
    return errors.New(
      'net/http: Server.ListenAndServeTLS is not implemented in GoScript',
    )
  }

  public Close(): $.GoError {
    return null
  }

  public Shutdown(_ctx: context.Context): $.GoError {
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

  public RegisterOnShutdown(_f: () => void): void {}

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
  public Header: Header

  constructor(init?: Partial<PushOptions>) {
    this.Header = init?.Header ?? new Header()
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

export const DefaultServeMux = new ServeMux()

export function NewServeMux(): ServeMux {
  return new ServeMux()
}

export function Handle(pattern: string, handler: Handler | null): void {
  DefaultServeMux.Handle(pattern, handler)
}

export function HandleFunc(pattern: string, handler: HandlerFunc): void {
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

export function MaxBytesHandler(handler: Handler | null, n: number): Handler {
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

export function TimeoutHandler(
  handler: Handler | null,
  _dt: number,
  msg: string,
): Handler {
  return {
    async ServeHTTP(w, r) {
      if (handler == null) {
        await Error(w, msg, StatusServiceUnavailable)
        return
      }
      return handler.ServeHTTP(w, r)
    },
  }
}

export async function ServeContent(
  w: ResponseWriter | null,
  req: Request | $.VarRef<Request> | null,
  _name: string,
  _modtime: time.Time,
  content: io.Reader | null,
): Promise<void> {
  await serveContent(w, $.pointerValueOrNil(req), _name, content, null)
}

// sniffLen is the most bytes that DetectContentType considers.
const sniffLen = 512

async function serveContent(
  w: ResponseWriter | null,
  req: Request | null,
  name: string,
  content: io.Reader | null,
  knownSize: number | null,
): Promise<void> {
  // Browser media seeks depend on FileServer and ServeContent sharing byte-range semantics.
  if (content == null) {
    await NotFound(w, req as Request | null)
    return
  }
  if (w == null) {
    return
  }
  const header = await w.Header()
  const seeker = content as io.Reader & Partial<io.Seeker>
  // A Content-Type entry with no value tells ServeContent to send no type.
  if (!Header_has(header, 'Content-Type')) {
    let contentType = mime.TypeByExtension(path.Ext(name))
    if (contentType === '' && typeof seeker.Seek === 'function') {
      // Detect the type from the first bytes, as net/http does, then rewind.
      const sniffed = new Uint8Array(sniffLen)
      const [n] = await io.ReadFull(content, sniffed)
      contentType = DetectContentType(sniffed.subarray(0, n))
      const [, err] = await seeker.Seek(0n, io.SeekStart)
      if (err != null) {
        await Error(w, "seeker can't seek", StatusInternalServerError)
        return
      }
    }
    if (contentType !== '') {
      Header_Set(header, 'Content-Type', contentType)
    }
  }
  const rangeHeader = req?.Header == null ? '' : Header_Get(req.Header, 'Range')
  if (rangeHeader === '' && knownSize != null) {
    Header_Set(header, 'Content-Length', String(knownSize))
    await w.WriteHeader(StatusOK)
    if (req?.Method !== MethodHead) {
      await io.Copy(w as io.Writer, content)
    }
    return
  }

  if (typeof seeker.Seek !== 'function') {
    const [data, err] = await io.ReadAll(content)
    if (err != null) {
      await Error(w, await err.Error(), StatusInternalServerError)
      return
    }
    const body = data ?? new Uint8Array(0)
    Header_Set(header, 'Content-Length', String(body.length))
    await w.WriteHeader(StatusOK)
    if (req?.Method !== MethodHead) {
      await w.Write(body)
    }
    return
  }

  let size = knownSize
  if (size == null) {
    const [end, err] = await seeker.Seek(0n, io.SeekEnd)
    if (err != null) {
      await Error(w, await err.Error(), StatusInternalServerError)
      return
    }
    size = Number(end)
  }
  const [, seekErr] = await seeker.Seek(0n, io.SeekStart)
  if (seekErr != null) {
    await Error(w, await seekErr.Error(), StatusInternalServerError)
    return
  }

  Header_Set(header, 'Accept-Ranges', 'bytes')
  const parsedRange =
    rangeHeader === '' ? null : parseHTTPRange(rangeHeader, size)
  if (parsedRange?.error === true) {
    Header_Set(header, 'Content-Range', `bytes */${size}`)
    Header_Set(header, 'Content-Length', '0')
    await w.WriteHeader(StatusRequestedRangeNotSatisfiable)
    return
  }

  let status = StatusOK
  let start = 0
  let length = size
  if (parsedRange?.range != null) {
    status = StatusPartialContent
    start = parsedRange.range.start
    length = parsedRange.range.length
    Header_Set(
      header,
      'Content-Range',
      `bytes ${start}-${start + length - 1}/${size}`,
    )
  }
  Header_Set(header, 'Content-Length', String(length))

  const [, rangeSeekErr] = await seeker.Seek(BigInt(start), io.SeekStart)
  if (rangeSeekErr != null) {
    await Error(w, await rangeSeekErr.Error(), StatusInternalServerError)
    return
  }
  await w.WriteHeader(status)
  if (req?.Method === MethodHead) {
    return
  }
  if (length === 0) {
    return
  }
  await io.CopyN(w as io.Writer, seeker, BigInt(length))
}

export * from './stubs.gs.js'
