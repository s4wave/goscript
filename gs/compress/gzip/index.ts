import * as $ from '@goscript/builtin/index.js'
import * as errors from '@goscript/errors/index.js'
import * as io from '@goscript/io/index.js'
import * as time from '@goscript/time/index.js'
import {
  Deflater,
  Inflater,
  validLevel,
} from '@goscript/internal/flateio/index.js'

export const NoCompression = 0
export const BestSpeed = 1
export const BestCompression = 9
export const DefaultCompression = -1
export const HuffmanOnly = -2
export let ErrChecksum = errors.New('gzip: invalid checksum')
export let ErrHeader = errors.New('gzip: invalid header')

export function __goscript_set_ErrChecksum(value: $.GoError): void {
  ErrChecksum = value
}
export function __goscript_set_ErrHeader(value: $.GoError): void {
  ErrHeader = value
}

type HeaderInit = Partial<{
  Comment: string
  Extra: $.Bytes
  ModTime: time.Time
  Name: string
  OS: number
}>

// Header is the header of a gzip file, which Reader and Writer embed.
export class Header {
  Comment: string
  Extra: $.Bytes
  ModTime: time.Time
  Name: string
  OS: number

  constructor(init?: HeaderInit) {
    this.Comment = init?.Comment ?? ''
    this.Extra = init?.Extra ?? null
    this.ModTime = init?.ModTime?.clone() ?? new time.Time()
    this.Name = init?.Name ?? ''
    this.OS = init?.OS ?? 0
  }

  clone(): Header {
    return new Header(this)
  }

  __goscriptAssign(header: Header): this {
    this.Comment = header.Comment
    this.Extra = header.Extra
    this.ModTime = header.ModTime.clone()
    this.Name = header.Name
    this.OS = header.OS
    return this
  }

  get Header(): Header {
    return this
  }
  set Header(header: Header) {
    this.__goscriptAssign(header)
  }

  static __typeInfo = $.registerStructType(
    'gzip.Header',
    () => new Header(),
    [],
    Header,
    () => [
      $.structField('Comment', $.basicType('string'), [0], 0, true),
      $.structField('Extra', $.sliceType($.basicType('uint8')), [1], 16, true),
      $.structField('ModTime', 'time.Time', [2], 40, true),
      $.structField('Name', $.basicType('string'), [3], 64, true),
      $.structField('OS', $.basicType('uint8'), [4], 80, true),
    ],
  )
}

// unknownOS is the OS of the header of a new Writer.
const unknownOS = 255

export class Reader extends Header {
  private readonly decompressor = new Inflater('gzip', {
    header: () => ErrHeader,
    checksum: () => ErrChecksum,
    dictionary: () => ErrHeader,
  })

  Read(p: $.Bytes): io.Awaitable<io.IOResult> {
    return this.decompressor.Read(p)
  }
  Close(): io.Awaitable<$.GoError> {
    return this.decompressor.Close()
  }
  Multistream(enabled: boolean): void {
    this.decompressor.Multistream(enabled)
  }

  Reset(r: io.Reader | null): io.Awaitable<$.GoError> {
    this.Header = new Header()
    return io.mapResult(this.decompressor.Reset(r), (err) => {
      if (err == null) {
        const header = this.decompressor.header
        this.Name = header.name
        this.Comment = header.comment
        this.Extra = header.extra
        this.OS = header.os
        if (header.time > 0) this.ModTime = time.Unix(BigInt(header.time), 0n)
      }
      return err
    })
  }
}

// Writer incrementally compresses input and writes complete flush boundaries.
export class Writer extends Header {
  private readonly compressor: Deflater

  constructor(w: io.Writer | null = null, level = DefaultCompression) {
    super({ OS: unknownOS })
    this.compressor = new Deflater('gzip', w, level, null, () => {
      const timestamp = this.ModTime.Unix()
      return {
        name: this.Name,
        comment: this.Comment,
        extra: this.Extra,
        time: timestamp > 0n ? Number(BigInt.asUintN(32, timestamp)) : 0,
        os: this.OS,
      }
    })
  }

  Write(p: $.Bytes): io.Awaitable<io.IOResult> {
    return this.compressor.Write(p)
  }
  Flush(): io.Awaitable<$.GoError> {
    return this.compressor.Flush()
  }
  Close(): io.Awaitable<$.GoError> {
    return this.compressor.Close()
  }

  Reset(w: io.Writer | null): void {
    this.compressor.Reset(w)
    this.Header = new Header({ OS: unknownOS })
  }
}

export function NewReader(
  r: io.Reader | null,
): io.Awaitable<[Reader | null, $.GoError]> {
  const reader = new Reader()
  return io.mapResult(reader.Reset(r), (err) =>
    err == null ? [reader, null] : [null, err],
  )
}

export function NewWriter(w: io.Writer | null): Writer {
  return new Writer(w)
}

export function NewWriterLevel(
  w: io.Writer | null,
  level: number,
): [Writer | null, $.GoError] {
  if (!validLevel(level))
    return [null, errors.New(`gzip: invalid compression level: ${level}`)]
  return [new Writer(w, level), null]
}
