import * as $ from '@goscript/builtin/index.js'
import * as bytes from '@goscript/bytes/index.js'
import * as context from '@goscript/context/index.js'
import * as errors from '@goscript/errors/index.js'
import * as http from '@goscript/net/http/index.js'
import * as io from '@goscript/io/index.js'
import * as strings from '@goscript/strings/index.js'
import * as testing from '@goscript/testing/index.js'

export const DefaultRemoteAddr = '1.2.3.4'

// A ResponseRecorder keeps what a handler writes to a response, for a test to
// look at.
export class ResponseRecorder implements http.ResponseWriter {
  public Code: number
  public HeaderMap: http.Header
  public Body: bytes.Buffer | $.VarRef<bytes.Buffer> | null
  public Flushed: boolean

  // The header is sent with the first byte, so later changes to HeaderMap do
  // not change it.
  private sentHeader: http.Header = null
  private wroteHeader = false
  private result: http.Response | null = null

  constructor(
    init?: Partial<
      Pick<ResponseRecorder, 'Code' | 'HeaderMap' | 'Body' | 'Flushed'>
    >,
  ) {
    this.Code = init?.Code ?? 0
    this.HeaderMap = init?.HeaderMap ?? null
    this.Body = init?.Body ?? null
    this.Flushed = init?.Flushed ?? false
  }

  public clone(): ResponseRecorder {
    return Object.assign(new ResponseRecorder(), this)
  }

  public Header(): http.Header {
    this.HeaderMap ??= new http.Header()
    return this.HeaderMap
  }

  public Write(p: $.Slice<number>): [number, $.GoError] {
    if (!this.wroteHeader) {
      const header = this.Header()
      if (
        !header!.has('Content-Type') &&
        http.Header_Get(header, 'Transfer-Encoding') === ''
      ) {
        http.Header_Set(header, 'Content-Type', http.DetectContentType(p))
      }
      this.WriteHeader(http.StatusOK)
    }
    $.pointerValueOrNil(this.Body)?.Write(p)
    return http.bodyAllowedForStatus(this.Code) ?
        [$.len(p), null]
      : [0, http.ErrBodyNotAllowed]
  }

  public WriteString(s: string): [number, $.GoError] {
    return this.Write($.stringToBytes(s))
  }

  public WriteHeader(statusCode: number): void {
    if (this.wroteHeader) {
      return
    }
    if (statusCode < 100 || statusCode > 999) {
      $.panic(`invalid WriteHeader code ${statusCode}`)
    }
    this.wroteHeader = true
    this.Code = statusCode
    this.sentHeader = http.Header_Clone(this.Header())
  }

  public Flush(): void {
    if (!this.wroteHeader) {
      this.WriteHeader(http.StatusOK)
    }
    this.Flushed = true
  }

  // Result returns the response that a client gets. It is made once, so it is
  // to be called after the handler has ended.
  public Result(): http.Response {
    if (this.result !== null) {
      return this.result
    }
    const header = this.sentHeader ?? http.Header_Clone(this.HeaderMap)
    const code = this.Code === 0 ? http.StatusOK : this.Code
    const body = $.pointerValueOrNil(this.Body)
    const length = http.Header_Get(header, 'Content-Length').trim()
    this.result = new http.Response({
      Status: `${String(code).padStart(3, '0')} ${http.StatusText(code)}`,
      StatusCode: code,
      Proto: 'HTTP/1.1',
      ProtoMajor: 1,
      ProtoMinor: 1,
      Header: header,
      Body:
        body === null ?
          http.NoBody
        : io.NopCloser(bytes.NewReader(body.Bytes())),
      ContentLength:
        /^[0-9]+$/.test(length) && BigInt(length) < 1n << 63n ?
          BigInt(length)
        : -1n,
      Trailer: this.trailer(header),
    })
    return this.result
  }

  // trailer returns the fields that the header announces, and those whose name
  // tells that they belong to the trailer.
  private trailer(header: http.Header): http.Header {
    const announced = header?.get('Trailer')
    const trailer: http.Header = new http.Header()
    for (const key of $.asArray(announced ?? null)
      .join(',')
      .split(',')) {
      const name = http.CanonicalHeaderKey(key.trim())
      const values = this.HeaderMap?.get(name)
      if (values !== undefined && !untrailed.test(name)) {
        trailer!.set(name, $.arrayToSlice([...$.asArray(values)]))
      }
    }
    for (const [key, values] of this.HeaderMap ?? []) {
      if (key.startsWith(http.TrailerPrefix)) {
        const name = key.slice(http.TrailerPrefix.length)
        for (const value of $.asArray(values)) {
          http.Header_Add(trailer, name, value)
        }
      }
    }
    return announced === undefined && trailer!.size === 0 ? null : trailer
  }
}

// untrailed matches the fields that a trailer cannot have.
const untrailed =
  /^(If-.*|Authorization|Cache-Control|Connection|Content-(Encoding|Length|Range|Type)|Expect|Host|Keep-Alive|Max-Forwards|Pragma|Proxy-(Authenticate|Authorization|Connection)|Range|Realm|Te|Trailer|Transfer-Encoding|Www-Authenticate)$/

export function NewRecorder(): ResponseRecorder {
  return new ResponseRecorder({
    Code: http.StatusOK,
    HeaderMap: new http.Header(),
    Body: new bytes.Buffer(),
  })
}

export function NewRequest(
  method: string,
  target: string,
  body: io.Reader | null,
): http.Request {
  return NewRequestWithContext(context.Background(), method, target, body)
}

export function NewRequestWithContext(
  ctx: any,
  method: string,
  target: string,
  body: io.Reader | null,
): http.Request {
  if (ctx == null) {
    throw errors.New('nil context')
  }
  const [parsed, err] = http.parseRequestLine(
    `${method || 'GET'} ${target} HTTP/1.1`,
  )
  if (parsed === null) {
    $.panic('invalid NewRequest arguments; ' + err!.Error())
  }
  const req = parsed!.WithContext(ctx)
  req.Header = new http.Header()
  req.Body = body === null ? http.NoBody : http.readCloserForBody(body)
  req.ContentLength = requestBodyContentLength(body)
  req.RemoteAddr = '192.0.2.1:1234'
  req.Host ||= 'example.com'
  if (target.startsWith('https://')) {
    req.TLS = {}
  }
  return req
}

function requestBodyContentLength(body: io.Reader | null): bigint {
  if (body == null) {
    return 0n
  }
  const value = $.pointerValueOrNil<io.Reader>(body)
  if (value === http.NoBody) {
    return 0n
  }
  if (
    value instanceof bytes.Buffer ||
    value instanceof bytes.Reader ||
    value instanceof strings.Reader
  ) {
    return BigInt(value.Len())
  }
  return -1n
}

export class Server {
  public Config: http.Server
  public Listener: any = null
  public EnableHTTP2 = false
  public TLS: any = null
  public URL: string
  private handler: http.Handler | null

  constructor(init?: Partial<Server> & { Handler?: http.Handler | null }) {
    this.handler = init?.Handler ?? null
    this.Config = init?.Config ?? new http.Server({ Handler: this.handler })
    this.URL = init?.URL ?? http.RegisterInProcessServer(this.handler)
  }

  public Client(): http.Client {
    return new http.Client({ Transport: new serverTransport(this) })
  }

  public Close(): void {
    http.UnregisterInProcessServer(this.URL)
  }

  public Start(): void {}

  public StartTLS(): void {
    this.URL = this.URL.replace(/^http:\/\//, 'https://')
  }

  public ServeHTTP(
    w: http.ResponseWriter | null,
    r: http.Request | $.VarRef<http.Request> | null,
  ): void | Promise<void> {
    return this.handler?.ServeHTTP(w, r)
  }
}

class serverTransport implements http.RoundTripper {
  constructor(private server: Server) {}

  public async RoundTrip(
    req: http.Request | $.VarRef<http.Request> | null,
  ): Promise<[http.Response | null, $.GoError]> {
    const request = $.pointerValue<http.Request | null>(req)
    if (request == null) {
      return [null, errors.New('net/http: nil Request')]
    }
    return await http.handlerRoundTrip(request, this.server)
  }
}

export function NewServer(handler: http.Handler | null): Server {
  return new Server({ Handler: handler })
}

export function NewTestServer(
  t: testing.TB,
  handler: http.Handler | null,
): Server {
  const server = NewServer({
    async ServeHTTP(w, r) {
      try {
        if (handler == null) {
          w?.WriteHeader(http.StatusInternalServerError)
          return
        }
        await handler.ServeHTTP(w, r)
      } catch (err) {
        if (err !== http.ErrAbortHandler) {
          t.Errorf('httptest: panic in server handler: %v', err)
        }
        throw http.ErrAbortHandler
      }
    },
  })
  t.Cleanup(() => server.Close())
  return server
}

export function NewTLSServer(handler: http.Handler | null): Server {
  const server = new Server({ Handler: handler })
  server.StartTLS()
  return server
}

export function NewUnstartedServer(handler: http.Handler | null): Server {
  return new Server({ Handler: handler })
}

export function Server_Start(_s: Server | $.VarRef<Server> | null): $.GoError {
  return errors.New(
    'net/http/httptest: Server.Start is not implemented in GoScript',
  )
}
