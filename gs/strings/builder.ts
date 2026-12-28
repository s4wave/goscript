import * as $ from '@goscript/builtin/index.js'

const BYTE_STRINGS: readonly string[] = Array.from({ length: 256 }, (_, i) =>
  String.fromCharCode(i),
)

function builderValue(
  builder: Builder | $.VarRef<Builder> | null | undefined,
): Builder {
  if (builder instanceof Builder) {
    return builder
  }
  return $.pointerValue<Builder>(builder)
}

function resolveForWrite(
  self: Builder | $.VarRef<Builder> | null | undefined,
): Builder {
  const builder = self instanceof Builder ? self : $.pointerValue<Builder>(self)
  if (builder._addr === null) {
    builder._addr = builder
  } else if (builder._addr !== builder) {
    $.panic("strings: illegal use of non-zero Builder copied by value")
  }
  return builder
}

export class Builder {
  private _content: string = ''
  /** @internal */ _addr: Builder | null = null
  // _cap is the capacity that Grow reserved, which nothing but Cap reads.
  private _cap = 0

  constructor(_init?: Partial<{}>) {
    // Simple constructor - no complex initialization needed
  }

  public clone(): Builder {
    const cloned = new Builder()
    cloned._content = this._content
    cloned._addr = this._addr
    cloned._cap = this._cap
    return cloned
  }

  // String returns the accumulated string.
  public String(): string {
    return builderValue(this)._content
  }

  // Len returns the number of accumulated bytes; b.Len() == len(b.String()).
  public Len(): number {
    return builderValue(this)._content.length
  }

  // Cap returns the capacity of the builder's underlying byte slice. It is the
  // total space allocated for the string being built and includes any bytes
  // already written.
  public Cap(): number {
    const builder = builderValue(this)
    return Math.max(builder._cap, builder._content.length)
  }

  // Reset resets the Builder to be empty.
  public Reset(): void {
    const builder = builderValue(this)
    builder._addr = null
    builder._content = ''
    builder._cap = 0
  }

  // Grow grows b's capacity, if necessary, to guarantee space for
  // another n bytes. After Grow(n), at least n bytes can be written to b
  // without another allocation. If n is negative, Grow panics.
  public Grow(n: number): void {
    const builder = resolveForWrite(this)
    if (n < 0) {
      $.panic('strings.Builder.Grow: negative count')
    }
    const cap = builder.Cap()
    if (cap - builder._content.length < n) {
      builder._cap = 2 * cap + n
    }
  }

  // Write appends the contents of p to b's buffer.
  // Write always returns len(p), nil.
  public Write(p: $.Bytes): [number, $.GoError] {
    const builder = resolveForWrite(this)
    const bytes = $.bytesToUint8Array(p)
    builder._content += $.bytesToString(bytes)
    return [bytes.length, null]
  }

  // WriteByte appends the byte c to b's buffer.
  // The returned error is always nil.
  public WriteByte(c: number): $.GoError {
    const builder = resolveForWrite(this)
    builder._content += BYTE_STRINGS[c & 0xff]
    return null
  }

  // WriteRune appends the UTF-8 encoding of Unicode code point r to b's buffer.
  // It returns the length of r and a nil error.
  public WriteRune(r: number): [number, $.GoError] {
    const builder = resolveForWrite(this)
    if (r >= 0 && r < 0x80) {
      builder._content += BYTE_STRINGS[r]
      return [1, null]
    }
    const str = $.runeToString(r)
    builder._content += str
    return [str.length, null]
  }

  // WriteString appends the contents of s to b's buffer.
  // It returns the length of s and a nil error.
  public WriteString(s: string): [number, $.GoError] {
    const builder = resolveForWrite(this)
    builder._content += s
    return [s.length, null]
  }

  // Register this type with the runtime type system
  static __typeInfo = $.registerStructType(
    'strings.Builder',
    new Builder(),
    [
      {
        name: 'String',
        args: [],
        returns: [{ type: { kind: $.TypeKind.Basic, name: 'string' } }],
      },
      {
        name: 'Len',
        args: [],
        returns: [{ type: { kind: $.TypeKind.Basic, name: 'number' } }],
      },
      {
        name: 'Cap',
        args: [],
        returns: [{ type: { kind: $.TypeKind.Basic, name: 'number' } }],
      },
      { name: 'Reset', args: [], returns: [] },
      {
        name: 'Grow',
        args: [{ name: 'n', type: { kind: $.TypeKind.Basic, name: 'number' } }],
        returns: [],
      },
      {
        name: 'Write',
        args: [
          {
            name: 'p',
            type: {
              kind: $.TypeKind.Slice,
              elemType: { kind: $.TypeKind.Basic, name: 'number' },
            },
          },
        ],
        returns: [
          { type: { kind: $.TypeKind.Basic, name: 'number' } },
          {
            type: $.errorInterfaceType,
          },
        ],
      },
      {
        name: 'WriteByte',
        args: [{ name: 'c', type: { kind: $.TypeKind.Basic, name: 'number' } }],
        returns: [
          {
            type: $.errorInterfaceType,
          },
        ],
      },
      {
        name: 'WriteRune',
        args: [{ name: 'r', type: { kind: $.TypeKind.Basic, name: 'number' } }],
        returns: [
          { type: { kind: $.TypeKind.Basic, name: 'number' } },
          {
            type: $.errorInterfaceType,
          },
        ],
      },
      {
        name: 'WriteString',
        args: [{ name: 's', type: { kind: $.TypeKind.Basic, name: 'string' } }],
        returns: [
          { type: { kind: $.TypeKind.Basic, name: 'number' } },
          {
            type: $.errorInterfaceType,
          },
        ],
      },
    ],
    Builder,
    [],
  )
}
