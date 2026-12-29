import * as $ from '@goscript/builtin/index.js'
import * as errors from '@goscript/errors/index.js'
import * as strconv from '@goscript/strconv/index.js'
import * as time from '@goscript/time/index.js'

import {
  errBlankCookie,
  errCookieNumLimitExceeded,
  errEqualNotFoundInCookie,
  errInvalidCookieName,
  errInvalidCookieValue,
  type Header,
  Header_Add,
  isToken,
  type ResponseWriter,
  SameSiteDefaultMode,
  SameSiteLaxMode,
  SameSiteNoneMode,
  SameSiteStrictMode,
  structFields,
  TimeFormat,
} from './wire.js'

// maxCookies is the number of cookies that a header may have.
const maxCookies = 3000

// A Cookie is an HTTP cookie as the Set-Cookie header of a response or the
// Cookie header of a request holds it.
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

  static __goscriptPointerMethods = true

  static __typeInfo = $.registerStructType(
    'http.Cookie',
    () => new Cookie(),
    [],
    Cookie,
    () =>
      structFields([
        ['Name', 'string'],
        ['Value', 'string'],
        ['Quoted', 'bool'],
        ['Path', 'string'],
        ['Domain', 'string'],
        ['Expires', 'time.Time'],
        ['RawExpires', 'string'],
        ['MaxAge', 'int'],
        ['Secure', 'bool'],
        ['HttpOnly', 'bool'],
        ['SameSite', 'http.SameSite'],
        ['Partitioned', 'bool'],
        ['Raw', 'string'],
        ['Unparsed', '[]string'],
      ]),
  )

  public clone(): Cookie {
    return new Cookie({ ...this, Expires: this.Expires.clone() })
  }

  // String returns the cookie for a Set-Cookie header, or '' if its name is
  // not valid. Bytes that a value or a path cannot have are dropped, and so is
  // a domain that is not valid, so that they add no attributes or headers.
  public String(): string {
    if (!isToken(this.Name)) {
      return ''
    }
    let text = this.Name + '=' + sanitizeValue(this.Value, this.Quoted)
    if (this.Path !== '') {
      text += '; Path=' + sanitizePath(this.Path)
    }
    if (validDomain(this.Domain)) {
      text += '; Domain=' + this.Domain.replace(/^\./, '')
    }
    if (validExpires(this.Expires)) {
      text += '; Expires=' + this.Expires.UTC().Format(TimeFormat)
    }
    if (this.MaxAge !== 0) {
      text += '; Max-Age=' + Math.max(this.MaxAge, 0)
    }
    if (this.HttpOnly) {
      text += '; HttpOnly'
    }
    if (this.Secure) {
      text += '; Secure'
    }
    if (this.SameSite === SameSiteNoneMode) {
      text += '; SameSite=None'
    } else if (this.SameSite === SameSiteLaxMode) {
      text += '; SameSite=Lax'
    } else if (this.SameSite === SameSiteStrictMode) {
      text += '; SameSite=Strict'
    }
    return text + (this.Partitioned ? '; Partitioned' : '')
  }

  // Valid returns the error for the first field that is not valid.
  public Valid(): $.GoError {
    if (!isToken(this.Name)) {
      return errors.New('http: invalid Cookie.Name')
    }
    if (!this.Expires.IsZero() && !validExpires(this.Expires)) {
      return errors.New('http: invalid Cookie.Expires')
    }
    const badValue = this.Value.match(/[^ -~]|["\\;]/)
    if (badValue !== null) {
      return errInvalidByte(badValue[0], 'Value')
    }
    const badPath = this.Path.match(/[^ -~]|;/)
    if (badPath !== null) {
      return errInvalidByte(badPath[0], 'Path')
    }
    if (this.Domain !== '' && !validDomain(this.Domain)) {
      return errors.New('http: invalid Cookie.Domain')
    }
    return this.Partitioned && !this.Secure ?
        errors.New('http: partitioned cookies must be set with Secure')
      : null
  }
}

function errInvalidByte(byte: string, field: string): $.GoError {
  const quoted = strconv.QuoteRune(byte.charCodeAt(0))
  return errors.New(`http: invalid byte ${quoted} in Cookie.${field}`)
}

// sanitizeValue drops the bytes that a value cannot have, and quotes one that
// has a space or a comma.
function sanitizeValue(value: string, quoted: boolean): string {
  const text = value.replace(/[^ -~]|["\\;]/g, '')
  return quoted || /[ ,]/.test(text) ? `"${text}"` : text
}

function sanitizePath(path: string): string {
  return path.replace(/[^ -~]|;/g, '')
}

function validExpires(t: time.Time): boolean {
  return t.Year() >= 1601
}

// validDomain reports whether domain is a domain name or an IPv4 address.
function validDomain(domain: string): boolean {
  const ipv4 = domain.split('.')
  if (
    ipv4.length === 4 &&
    ipv4.every((part) => /^(0|[1-9]\d{0,2})$/.test(part) && Number(part) < 256)
  ) {
    return true
  }
  if (domain.length > 255 || !/[A-Za-z]/.test(domain)) {
    return false
  }
  const labels = domain.replace(/^\./, '').split('.')
  if (labels.length > 1 && labels[labels.length - 1] === '') {
    labels.pop()
  }
  return labels.every((label) =>
    /^[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/.test(label),
  )
}

// parseValue returns the value without the quotes around it, whether it had
// them, and whether it is valid.
function parseValue(
  raw: string,
  allowQuotes: boolean,
): [string, boolean, boolean] {
  const quoted = allowQuotes && /^".*"$/s.test(raw) && raw.length > 1
  const value = quoted ? raw.slice(1, -1) : raw
  return /[^ -~]|["\\;]/.test(value) ?
      ['', quoted, false]
    : [value, quoted, true]
}

function trim(s: string): string {
  return s.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, '')
}

// cut splits s at the first equals sign.
function cut(s: string): [string, string, boolean] {
  const i = s.indexOf('=')
  return i < 0 ? [s, '', false] : [s.slice(0, i), s.slice(i + 1), true]
}

// AddCookie adds the name and the value of cookie to the Cookie header.
export function addCookie(header: Header, cookie: Cookie): void {
  const text =
    cookie.Name.replace(/[\r\n]/g, '-') +
    '=' +
    sanitizeValue(cookie.Value, cookie.Quoted)
  const before = $.asArray(header?.get('Cookie') ?? null)[0] ?? ''
  header!.set(
    'Cookie',
    $.arrayToSlice([before === '' ? text : before + '; ' + text]),
  )
}

// readCookies returns the valid cookies of the Cookie headers called name, or
// all of them if it is empty.
export function readCookies(
  header: Header,
  name: string,
): $.Slice<Cookie | null> {
  const parts = $.asArray(header?.get('Cookie') ?? null).flatMap((line) =>
    trim(line).split(';'),
  )
  const cookies: Cookie[] = []
  if (parts.length <= maxCookies) {
    for (const part of parts) {
      const [rawName, rawValue] = cut(trim(part))
      const key = trim(rawName)
      const [value, quoted, ok] = parseValue(rawValue, true)
      if (isToken(key) && ok && (name === '' || name === key)) {
        cookies.push(new Cookie({ Name: key, Value: value, Quoted: quoted }))
      }
    }
  }
  return $.arrayToSlice<Cookie | null>(cookies)
}

// readSetCookies returns the valid cookies of the Set-Cookie headers.
export function readSetCookies(header: Header): $.Slice<Cookie | null> {
  const lines = $.asArray(header?.get('Set-Cookie') ?? null)
  const cookies: Cookie[] = []
  if (lines.length <= maxCookies) {
    for (const line of lines) {
      const [cookie] = ParseSetCookie(line)
      if (cookie !== null) {
        cookies.push(cookie)
      }
    }
  }
  return $.arrayToSlice<Cookie | null>(cookies)
}

// ParseCookie parses a Cookie header, which has the names and values of
// cookies.
export function ParseCookie(line: string): [$.Slice<Cookie | null>, $.GoError] {
  const parts = line.split(';')
  if (parts.length > maxCookies) {
    return [null, errCookieNumLimitExceeded]
  }
  if (parts.length === 1 && trim(line) === '') {
    return [null, errBlankCookie]
  }
  const cookies: Cookie[] = []
  for (const part of parts) {
    const [name, rawValue, found] = cut(trim(part))
    if (!found) {
      return [null, errEqualNotFoundInCookie]
    }
    if (!isToken(name)) {
      return [null, errInvalidCookieName]
    }
    const [value, quoted, ok] = parseValue(rawValue, true)
    if (!ok) {
      return [null, errInvalidCookieValue]
    }
    cookies.push(new Cookie({ Name: name, Value: value, Quoted: quoted }))
  }
  return [$.arrayToSlice<Cookie | null>(cookies), null]
}

// ParseSetCookie parses a Set-Cookie header, which has a cookie and its
// attributes. Those that are not known or not valid are in Unparsed.
export function ParseSetCookie(line: string): [Cookie | null, $.GoError] {
  const parts = trim(line).split(';').map(trim)
  if (parts.length === 1 && parts[0] === '') {
    return [null, errBlankCookie]
  }
  const [rawName, rawValue, found] = cut(parts[0])
  if (!found) {
    return [null, errEqualNotFoundInCookie]
  }
  const name = trim(rawName)
  if (!isToken(name)) {
    return [null, errInvalidCookieName]
  }
  const [value, quoted, ok] = parseValue(rawValue, true)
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
  for (const part of parts.slice(1)) {
    const [attribute, rawValue] = cut(part)
    if (part === '' || !isASCII(attribute)) {
      continue
    }
    const [value, , ok] = parseValue(rawValue, false)
    if (!ok || !setAttribute(cookie, attribute.toLowerCase(), value)) {
      unparsed.push(part)
    }
  }
  cookie.Unparsed = unparsed.length === 0 ? null : $.arrayToSlice(unparsed)
  return [cookie, null]
}

function isASCII(s: string): boolean {
  return /^[ -~]*$/.test(s)
}

// setAttribute sets a field of cookie, and reports whether the attribute is
// known and its value is valid.
function setAttribute(cookie: Cookie, name: string, value: string): boolean {
  switch (name) {
    case 'samesite': {
      const mode = isASCII(value) ? value.toLowerCase() : ''
      cookie.SameSite =
        mode === 'lax' ? SameSiteLaxMode
        : mode === 'strict' ? SameSiteStrictMode
        : mode === 'none' ? SameSiteNoneMode
        : SameSiteDefaultMode
      return true
    }
    case 'secure':
      cookie.Secure = true
      return true
    case 'httponly':
      cookie.HttpOnly = true
      return true
    case 'domain':
      cookie.Domain = value
      return true
    case 'max-age': {
      const [seconds, err] = strconv.Atoi(value)
      if (err !== null || (seconds !== 0 && value[0] === '0')) {
        return false
      }
      cookie.MaxAge = seconds <= 0 ? -1 : seconds
      return true
    }
    case 'expires': {
      cookie.RawExpires = value
      let [expires, err] = time.Parse(time.RFC1123, value)
      if (err !== null) {
        ;[expires, err] = time.Parse('Mon, 02-Jan-2006 15:04:05 MST', value)
      }
      cookie.Expires = err === null ? expires.UTC() : new time.Time()
      return err === null
    }
    case 'path':
      cookie.Path = value
      return true
    case 'partitioned':
      cookie.Partitioned = true
      return true
  }
  return false
}

// SetCookie adds a Set-Cookie header to the response, unless the name of the
// cookie is not valid.
export async function SetCookie(
  w: ResponseWriter | null,
  cookie: Cookie | $.VarRef<Cookie> | null,
): Promise<void> {
  const text = $.pointerValue<Cookie>(cookie).String()
  if (text !== '') {
    Header_Add(await w!.Header(), 'Set-Cookie', text)
  }
}
