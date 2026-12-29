import * as $ from '@goscript/builtin/index.js'
import * as errors from '@goscript/errors/index.js'
import * as fs from '@goscript/io/fs/fs.js'
import { Stat } from '@goscript/io/fs/stat.js'
import * as io from '@goscript/io/index.js'
import * as mime from '@goscript/mime/index.js'
import * as url from '@goscript/net/url/index.js'
import * as path from '@goscript/path/index.js'
import * as time from '@goscript/time/index.js'

import {
  Error,
  NotFound,
  Request,
  htmlEscape,
  type Handler,
  type maybePromise,
} from './client.js'
import {
  DetectContentType,
  Header_Del,
  Header_Get,
  Header_Set,
  Header_has,
  MethodGet,
  MethodHead,
  ParseTime,
  StatusBadRequest,
  StatusForbidden,
  StatusInternalServerError,
  StatusMovedPermanently,
  StatusNotFound,
  StatusNotModified,
  StatusOK,
  StatusPartialContent,
  StatusPreconditionFailed,
  StatusRequestedRangeNotSatisfiable,
  TimeFormat,
  parseHTTPRange,
  type ResponseWriter,
} from './wire.js'

export interface FileSystem {
  Open(name: string): maybePromise<[File | null, $.GoError]>
}

export interface File extends io.Closer, io.Reader, io.Seeker {
  Readdir(count: number): maybePromise<[$.Slice<fs.FileInfo> | null, $.GoError]>
  Stat(): maybePromise<[fs.FileInfo | null, $.GoError]>
}

// readDirFile is a file that lists its directory entries. Its methods may be
// those of a host that answers later.
type readDirFile = {
  ReadDir(n: number): maybePromise<[$.Slice<fs.DirEntry>, $.GoError]>
}

// FS makes the files of fsys available to FileServer.
export function FS(fsys: fs.FS): FileSystem {
  return {
    async Open(name: string): Promise<[File | null, $.GoError]> {
      name = name === '/' ? '.' : name.replace(/^\//, '')
      const [file, err] = (await fsys?.Open(name)) ?? [null, fs.ErrInvalid]
      if (err !== null || file === null) {
        return [null, await mapOpenError(err, name, fsys)]
      }
      return [new ioFile(file), null]
    },
  }
}

// mapOpenError returns the error for a name that could not be opened. A name
// that goes through a file, not a directory, does not exist.
async function mapOpenError(
  err: $.GoError,
  name: string,
  fsys: fs.FS,
): Promise<$.GoError> {
  if (errors.Is(err, fs.ErrNotExist) || errors.Is(err, fs.ErrPermission)) {
    return err
  }
  for (
    let end = name.indexOf('/');
    end >= 0;
    end = name.indexOf('/', end + 1)
  ) {
    const [info, statErr] = await Stat(fsys, name.slice(0, end))
    if (statErr !== null || info === null) {
      return err
    }
    if (!info.IsDir()) {
      return fs.ErrNotExist
    }
  }
  return err
}

const errMissingSeek = errors.New('io.File missing Seek method')
const errMissingReadDir = errors.New('io.File directory missing ReadDir method')

// ioFile is a file of an fs.FS.
class ioFile implements File {
  private file: Exclude<fs.File, null>

  constructor(file: fs.File) {
    this.file = $.pointerValue(file)
  }

  Close(): maybePromise<$.GoError> {
    return this.file.Close()
  }

  Read(p: $.Bytes): maybePromise<[number, $.GoError]> {
    return this.file.Read(p as Uint8Array)
  }

  Stat(): maybePromise<[fs.FileInfo | null, $.GoError]> {
    return this.file.Stat()
  }

  Seek(offset: bigint, whence: number): [bigint, $.GoError] {
    const seeker = this.file as Partial<io.Seeker>
    return typeof seeker.Seek === 'function' ?
        seeker.Seek(offset, whence)
      : [0n, errMissingSeek]
  }

  ReadDir(count: number): maybePromise<[$.Slice<fs.DirEntry>, $.GoError]> {
    const dir = this.file as unknown as Partial<readDirFile>
    return typeof dir.ReadDir === 'function' ?
        dir.ReadDir(count)
      : [null, errMissingReadDir]
  }

  async Readdir(count: number): Promise<[$.Slice<fs.FileInfo>, $.GoError]> {
    const list: fs.FileInfo[] = []
    for (;;) {
      const [entries, err] = await this.ReadDir(count - list.length)
      for (const entry of $.asArray(entries)) {
        const [info, infoErr] =
          await $.pointerValue<Exclude<fs.DirEntry, null>>(entry).Info()
        if (infoErr === null) {
          list.push(info)
        }
      }
      if (err !== null || count < 0 || list.length >= count) {
        return [list.length === 0 ? null : $.arrayToSlice(list), err]
      }
    }
  }
}

// FileServer serves the files of root. The path of a request names a file.
export function FileServer(root: FileSystem | null): Handler {
  return {
    async ServeHTTP(w, r): Promise<void> {
      const req = $.pointerValue<Request>(r)
      if (!req.URL.Path.startsWith('/')) {
        req.URL.Path = '/' + req.URL.Path
      }
      await serveFile(w!, req, root!, path.Clean(req.URL.Path), true)
    },
  }
}

export function FileServerFS(fsys: fs.FS): Handler {
  return FileServer(FS(fsys))
}

// ServeFile finds no file: this package cannot read the files of the host.
export async function ServeFile(
  w: ResponseWriter | null,
  r: Request | $.VarRef<Request> | null,
  _name: string,
): Promise<void> {
  const req = $.pointerValue<Request>(r)
  if (containsDotDot(req.URL.Path)) {
    await serveError(w!, 'invalid URL path', StatusBadRequest)
    return
  }
  await serveError(w!, '404 page not found', StatusNotFound)
}

// ServeFileFS answers with the contents of the named file or directory.
export async function ServeFileFS(
  w: ResponseWriter | null,
  r: Request | $.VarRef<Request> | null,
  fsys: fs.FS,
  name: string,
): Promise<void> {
  const req = $.pointerValue<Request>(r)
  // A program may have made name from the path of the request.
  if (containsDotDot(req.URL.Path)) {
    await serveError(w!, 'invalid URL path', StatusBadRequest)
    return
  }
  await serveFile(w!, req, FS(fsys), name, false)
}

function containsDotDot(name: string): boolean {
  return name.split(/[/\\]/).includes('..')
}

// serveFile answers with the named file of root. If redirect is set, it sends
// the client to the canonical path first: a directory ends in a slash.
async function serveFile(
  w: ResponseWriter,
  req: Request,
  root: FileSystem,
  name: string,
  redirect: boolean,
): Promise<void> {
  const requestPath = req.URL.Path
  if (requestPath.endsWith('/index.html')) {
    await localRedirect(w, req, './')
    return
  }

  const [file, err] = await root.Open(name)
  if (err !== null || file === null) {
    await serveError(w, ...httpError(err))
    return
  }
  let index: File | null = null
  try {
    const [info, statErr] = await statFile(file)
    if (statErr !== null || info === null) {
      await serveError(w, ...httpError(statErr))
      return
    }

    if (!info.IsDir()) {
      if (redirect && requestPath.endsWith('/')) {
        const base = path.Base(requestPath)
        if (base === '/' || base === '.') {
          await serveError(
            w,
            'http: attempting to traverse a non-directory',
            StatusInternalServerError,
          )
          return
        }
        await localRedirect(w, req, '../' + base)
        return
      }
      await serveFileContent(w, req, info, file)
      return
    }

    if (!requestPath.endsWith('/')) {
      await localRedirect(w, req, path.Base(requestPath) + '/')
      return
    }
    index = (await root.Open(name.replace(/\/$/, '') + '/index.html'))[0]
    if (index !== null) {
      const [indexInfo, indexErr] = await statFile(index)
      if (indexErr === null && indexInfo !== null && !indexInfo.IsDir()) {
        await serveFileContent(w, req, indexInfo, index)
        return
      }
    }

    if (await notModifiedSince(req, info.ModTime())) {
      await writeNotModified(w)
      return
    }
    await setLastModified(w, info.ModTime())
    await listDirectory(w, file)
  } finally {
    await index?.Close()
    await file.Close()
  }
}

async function serveFileContent(
  w: ResponseWriter,
  req: Request,
  info: Exclude<fs.FileInfo, null>,
  file: File,
): Promise<void> {
  const size = Number(info.Size())
  await serveContent(w, req, info.Name(), info.ModTime(), file, () => [
    size,
    null,
  ])
}

// statFile describes a file. Its FileInfo may be a pointer to a struct
// variable of Go.
async function statFile(file: File): Promise<[fs.FileInfo, $.GoError]> {
  const [info, err] = await file.Stat()
  return [$.pointerValueOrNil<Exclude<fs.FileInfo, null>>(info), err]
}

// httpError returns the text and the status for an error of a FileSystem. It
// does not show the error, which may name a file of the host.
function httpError(err: $.GoError): [string, number] {
  if (errors.Is(err, fs.ErrNotExist)) {
    return ['404 page not found', StatusNotFound]
  }
  if (errors.Is(err, fs.ErrPermission)) {
    return ['403 Forbidden', StatusForbidden]
  }
  return ['500 Internal Server Error', StatusInternalServerError]
}

// serveError answers with an error, without the headers for the content.
async function serveError(
  w: ResponseWriter,
  text: string,
  code: number,
): Promise<void> {
  const header = await w.Header()
  for (const key of [
    'Cache-Control',
    'Content-Encoding',
    'Etag',
    'Last-Modified',
  ]) {
    Header_Del(header, key)
  }
  await Error(w, text, code)
}

// localRedirect sends the client to a path relative to its request, which
// holds beneath StripPrefix too.
async function localRedirect(
  w: ResponseWriter,
  req: Request,
  target: string,
): Promise<void> {
  if (/%2f/i.test(req.URL.EscapedPath())) {
    await NotFound(w, req)
    return
  }
  const query = req.URL.RawQuery
  Header_Set(
    await w.Header(),
    'Location',
    target + (query === '' ? '' : '?' + query),
  )
  await w.WriteHeader(StatusMovedPermanently)
}

// listDirectory answers with a page of links to the entries of a directory.
async function listDirectory(w: ResponseWriter, file: File): Promise<void> {
  const dir = file as unknown as Partial<readDirFile>
  const [entries, err] =
    typeof dir.ReadDir === 'function' ?
      await dir.ReadDir(-1)
    : await file.Readdir(-1)
  if (err !== null) {
    await Error(w, 'Error reading directory', StatusInternalServerError)
    return
  }
  const names = $.asArray<any>(entries as $.Slice<any>)
    .map((item) => {
      const entry = $.pointerValue<{ Name(): string; IsDir(): boolean }>(item)
      return { name: entry.Name(), dir: entry.IsDir() }
    })
    .sort((a, b) => $.stringCompare(a.name, b.name))
  let body =
    '<!doctype html>\n<meta name="viewport" content="width=device-width">\n<pre>\n'
  for (const entry of names) {
    const name = entry.dir ? entry.name + '/' : entry.name
    const href = new url.URL()
    href.Path = name
    body += `<a href="${href.String()}">${htmlEscape(name)}</a>\n`
  }
  Header_Set(await w.Header(), 'Content-Type', 'text/html; charset=utf-8')
  await w.Write($.stringToBytes(body + '</pre>\n'))
}

// ServeContent answers with content, which it can send in part and leave out
// if the client has it. name gives the type, and modtime the time of the last
// change.
export async function ServeContent(
  w: ResponseWriter | null,
  req: Request | $.VarRef<Request> | null,
  name: string,
  modtime: time.Time,
  content: io.ReadSeeker | null,
): Promise<void> {
  const seeker = content!
  await serveContent(
    w!,
    $.pointerValue<Request>(req),
    name,
    modtime,
    seeker,
    async () => {
      const [size, err] = await seeker.Seek(0n, io.SeekEnd)
      if (err === null) {
        const [, startErr] = await seeker.Seek(0n, io.SeekStart)
        if (startErr === null) {
          return [Number(size), null]
        }
      }
      return [0, errors.New("seeker can't seek")]
    },
  )
}

// sniffLen is the most bytes that DetectContentType considers.
const sniffLen = 512

async function serveContent(
  w: ResponseWriter,
  req: Request,
  name: string,
  modtime: time.Time,
  content: io.ReadSeeker,
  sizeOf: () => maybePromise<[number, $.GoError]>,
): Promise<void> {
  await setLastModified(w, modtime)
  const [done, rangeHeader] = await checkPreconditions(w, req, modtime)
  if (done) {
    return
  }

  // A Content-Type entry with no value asks to send no type.
  const header = await w.Header()
  let contentType = Header_Get(header, 'Content-Type')
  if (!Header_has(header, 'Content-Type')) {
    contentType = mime.TypeByExtension(path.Ext(name))
    if (contentType === '') {
      const start = new Uint8Array(sniffLen)
      const [n] = await io.ReadFull(content, start)
      contentType = DetectContentType(start.subarray(0, n))
      const [, err] = await content.Seek(0n, io.SeekStart)
      if (err !== null) {
        await serveError(w, "seeker can't seek", StatusInternalServerError)
        return
      }
    }
    Header_Set(header, 'Content-Type', contentType)
  }

  const [size, sizeErr] = await sizeOf()
  if (sizeErr !== null) {
    await serveError(w, await sizeErr.Error(), StatusInternalServerError)
    return
  }
  let ranges = parseHTTPRange(rangeHeader, size)
  if (ranges === null || ranges === 'no overlap') {
    if (ranges === null || size > 0) {
      const text =
        ranges === null ? 'invalid range' : 'invalid range: failed to overlap'
      if (ranges !== null) {
        Header_Set(header, 'Content-Range', `bytes */${size}`)
      }
      await serveError(w, text, StatusRequestedRangeNotSatisfiable)
      return
    }
    ranges = []
  }
  if (ranges.reduce((sum, range) => sum + range.length, 0) > size) {
    ranges = []
  }

  // Send one part as it is, and more as the parts of a multipart message.
  let sendSize = size
  const contentRange = (range: { start: number; length: number }) =>
    `bytes ${range.start}-${range.start + range.length - 1}/${size}`
  const heads: string[] = []
  let end = ''
  if (ranges.length === 1) {
    const [, err] = await content.Seek(BigInt(ranges[0].start), io.SeekStart)
    if (err !== null) {
      await serveError(w, await err.Error(), StatusRequestedRangeNotSatisfiable)
      return
    }
    sendSize = ranges[0].length
    Header_Set(header, 'Content-Range', contentRange(ranges[0]))
  } else if (ranges.length > 1) {
    const boundary = randomBoundary()
    end = `\r\n--${boundary}--\r\n`
    sendSize = end.length
    for (const range of ranges) {
      const head =
        `${heads.length === 0 ? '' : '\r\n'}--${boundary}\r\n` +
        `Content-Range: ${contentRange(range)}\r\n` +
        `Content-Type: ${contentType}\r\n\r\n`
      heads.push(head)
      sendSize += head.length + range.length
    }
    Header_Set(
      header,
      'Content-Type',
      `multipart/byteranges; boundary=${boundary}`,
    )
  }

  Header_Set(header, 'Accept-Ranges', 'bytes')
  if (ranges.length > 0 || Header_Get(header, 'Content-Encoding') === '') {
    Header_Set(header, 'Content-Length', String(sendSize))
  }
  await w.WriteHeader(ranges.length > 0 ? StatusPartialContent : StatusOK)
  if (req.Method === MethodHead) {
    return
  }
  if (ranges.length < 2) {
    if (sendSize > 0) {
      await io.CopyN(w as io.Writer, content, BigInt(sendSize))
    }
    return
  }
  for (const [i, range] of ranges.entries()) {
    let [, err] = await w.Write($.stringToBytes(heads[i]))
    if (err === null) {
      ;[, err] = await content.Seek(BigInt(range.start), io.SeekStart)
    }
    if (err === null) {
      ;[, err] = await io.CopyN(w as io.Writer, content, BigInt(range.length))
    }
    if (err !== null) {
      return
    }
  }
  await w.Write($.stringToBytes(end))
}

function randomBoundary(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(30))
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

// hasTime reports whether a modification time is known.
function hasTime(modtime: time.Time | null): modtime is time.Time {
  return (
    modtime != null &&
    !modtime.IsZero() &&
    !(modtime.Unix() === 0n && modtime.Nanosecond() === 0)
  )
}

async function setLastModified(
  w: ResponseWriter,
  modtime: time.Time,
): Promise<void> {
  if (hasTime(modtime)) {
    Header_Set(
      await w.Header(),
      'Last-Modified',
      modtime.UTC().Format(TimeFormat),
    )
  }
}

async function writeNotModified(w: ResponseWriter): Promise<void> {
  const header = await w.Header()
  Header_Del(header, 'Content-Type')
  Header_Del(header, 'Content-Length')
  Header_Del(header, 'Content-Encoding')
  if (Header_Get(header, 'Etag') !== '') {
    Header_Del(header, 'Last-Modified')
  }
  await w.WriteHeader(StatusNotModified)
}

// checkPreconditions compares the conditions of the request with the state of
// the content, as RFC 7232 section 6 orders them. It reports whether it sent
// the response, and otherwise returns the range to send.
async function checkPreconditions(
  w: ResponseWriter,
  req: Request,
  modtime: time.Time,
): Promise<[boolean, string]> {
  const etag = Header_Get(await w.Header(), 'Etag')
  const get = (key: string) => Header_Get(req.Header, key)
  const reads = req.Method === MethodGet || req.Method === MethodHead

  // If-Match, or else If-Unmodified-Since, must hold.
  const ifMatch = get('If-Match')
  const failed =
    ifMatch !== '' ?
      !etags(ifMatch).some(
        (tag) => tag === '*' || (tag === etag && tag.startsWith('"')),
      )
    : isBefore(get('If-Unmodified-Since'), modtime) === true
  if (failed) {
    await w.WriteHeader(StatusPreconditionFailed)
    return [true, '']
  }

  // The client has the content if If-None-Match names it or, without that
  // header, if it did not change since If-Modified-Since.
  const ifNoneMatch = get('If-None-Match')
  const strong = (tag: string) => tag.replace(/^W\//, '')
  const has =
    ifNoneMatch !== '' ?
      etags(ifNoneMatch).some(
        (tag) => tag === '*' || strong(tag) === strong(etag),
      )
    : await notModifiedSince(req, modtime)
  if (has) {
    if (reads) {
      await writeNotModified(w)
    } else {
      await w.WriteHeader(StatusPreconditionFailed)
    }
    return [true, '']
  }

  // If-Range must name this version, or else all of the content is sent.
  const ifRange = get('If-Range')
  if (reads && ifRange !== '') {
    const [tag] = scanETag(ifRange)
    let same = false
    if (tag !== '') {
      same = tag === etag && tag.startsWith('"')
    } else if (modtime != null && !modtime.IsZero()) {
      const [date, err] = ParseTime(ifRange)
      same = err === null && date.Unix() === modtime.Unix()
    }
    if (!same) {
      return [false, '']
    }
  }
  return [false, get('Range')]
}

// notModifiedSince reports whether the request has an If-Modified-Since date
// at or after modtime.
function notModifiedSince(req: Request, modtime: time.Time): boolean {
  return (
    (req.Method === MethodGet || req.Method === MethodHead) &&
    isBefore(Header_Get(req.Header, 'If-Modified-Since'), modtime) === false
  )
}

// isBefore reports whether the date of a header is before modtime, in whole
// seconds, and null if either is unknown.
function isBefore(text: string, modtime: time.Time): boolean | null {
  if (text === '' || !hasTime(modtime)) {
    return null
  }
  const [date, err] = ParseTime(text)
  return err !== null ? null : date.Unix() < modtime.Unix()
}

// etags returns the entity tags of a list, up to the first malformed one.
function etags(list: string): string[] {
  const out: string[] = []
  for (;;) {
    list = list.replace(/^[ \t\r\n,]+/, '')
    if (list.startsWith('*')) {
      out.push('*')
      return out
    }
    const [tag, rest] = scanETag(list)
    if (tag === '') {
      return out
    }
    out.push(tag)
    list = rest
  }
}

// scanETag returns the entity tag at the start of text and what follows it.
function scanETag(text: string): [string, string] {
  text = text.replace(/^[ \t\r\n]+/, '')
  const tag = /^(?:W\/)?"[^\0- "\x7f]*"/.exec(text)?.[0] ?? ''
  return [tag, text.slice(tag.length)]
}
