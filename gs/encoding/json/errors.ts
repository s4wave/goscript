import * as $ from '@goscript/builtin/index.js'
import type * as reflect from '@goscript/reflect/index.js'

// GoType names a Go type in the Type field of an error in a program without
// reflect, where nothing but Error can use it.
export class GoType {
  constructor(private readonly name: string) {}

  public String(): string {
    return this.name
  }
}

$.registerStructType(
  'json.goType',
  undefined,
  [$.methodSignature('String', [], [$.basicType('string')], true)],
  GoType,
)

// goType returns the reflect.Type of a type descriptor.
export function goType(info: $.TypeInfo | string): reflect.Type {
  return ($.reflectTypeOf(info) ??
    new GoType($.typeInfoGoString(info) ?? 'unknown')) as reflect.Type
}

const string = $.basicType('string')
const int64 = $.basicType('int64')

// field describes the exported field at index of an error struct.
function field(
  index: number,
  name: string,
  type: $.TypeInfo | string,
): $.StructFieldInfo {
  return $.structField(name, type, [index], 16 * index, true)
}

const unwrap = $.methodSignature('Unwrap', [], ['error'], true)

// SyntaxError is a malformed JSON input.
export class SyntaxError {
  public Offset: bigint
  // truncated is set when the input ends before its value does.
  public readonly truncated: boolean
  private readonly msg: string

  constructor(
    init?: Partial<{ Offset: bigint; msg: string; truncated: boolean }>,
  ) {
    this.msg = init?.msg ?? ''
    this.Offset = init?.Offset ?? 0n
    this.truncated = init?.truncated ?? false
  }

  public Error(): string {
    return this.msg
  }
}

$.registerErrorType('json.SyntaxError', SyntaxError, [
  field(0, 'Offset', int64),
])

export class InvalidUTF8Error {
  public S: string

  constructor(init?: Partial<{ S: string }>) {
    this.S = init?.S ?? ''
  }

  public Error(): string {
    return 'json: invalid UTF-8 in string: ' + JSON.stringify(this.S)
  }
}

$.registerErrorType('json.InvalidUTF8Error', InvalidUTF8Error, [
  field(0, 'S', string),
])

// InvalidUnmarshalError is an Unmarshal into something other than a pointer.
export class InvalidUnmarshalError {
  public Type: reflect.Type | null

  constructor(init?: Partial<{ Type: reflect.Type | null }>) {
    this.Type = init?.Type ?? null
  }

  public Error(): string {
    if (this.Type === null) {
      return 'json: Unmarshal(nil)'
    }
    const name = this.Type.String()
    return `json: Unmarshal(${name.startsWith('*') ? 'nil' : 'non-pointer'} ${name})`
  }
}

$.registerErrorType('json.InvalidUnmarshalError', InvalidUnmarshalError, [
  field(0, 'Type', 'reflect.Type'),
])

// MarshalerError is an error from a MarshalJSON or MarshalText method.
export class MarshalerError {
  public Type: reflect.Type | null
  public Err: $.GoError
  private readonly sourceFunc: string

  constructor(
    init?: Partial<{
      Type: reflect.Type | null
      Err: $.GoError
      sourceFunc: string
    }>,
  ) {
    this.Type = init?.Type ?? null
    this.Err = init?.Err ?? null
    this.sourceFunc = init?.sourceFunc ?? 'MarshalJSON'
  }

  public Error(): string {
    return `json: error calling ${this.sourceFunc} for type ${this.Type?.String()}: ${this.Err?.Error()}`
  }

  public Unwrap(): $.GoError {
    return this.Err
  }
}

$.registerErrorType(
  'json.MarshalerError',
  MarshalerError,
  [field(0, 'Type', 'reflect.Type'), field(1, 'Err', 'error')],
  [unwrap],
)

export class UnmarshalFieldError {
  public Key: string
  public Type: reflect.Type | null
  public Field: { Name: string } | null

  constructor(
    init?: Partial<{
      Key: string
      Type: reflect.Type | null
      Field: { Name: string } | null
    }>,
  ) {
    this.Key = init?.Key ?? ''
    this.Type = init?.Type ?? null
    this.Field = init?.Field ?? null
  }

  public Error(): string {
    return `json: cannot unmarshal object key ${JSON.stringify(this.Key)} into unexported field ${this.Field?.Name} of type ${this.Type?.String()}`
  }
}

$.registerErrorType('json.UnmarshalFieldError', UnmarshalFieldError, [
  field(0, 'Key', string),
  field(1, 'Type', 'reflect.Type'),
  field(2, 'Field', 'reflect.StructField'),
])

// UnmarshalTypeError is a JSON value that does not fit its Go type.
export class UnmarshalTypeError {
  public Value: string
  public Type: reflect.Type | null
  public Offset: bigint
  public Struct: string
  public Field: string
  public Err: $.GoError

  constructor(
    init?: Partial<{
      Value: string
      Type: reflect.Type | null
      Offset: bigint
      Struct: string
      Field: string
      Err: $.GoError
    }>,
  ) {
    this.Value = init?.Value ?? ''
    this.Type = init?.Type ?? null
    this.Offset = init?.Offset ?? 0n
    this.Struct = init?.Struct ?? ''
    this.Field = init?.Field ?? ''
    this.Err = init?.Err ?? null
  }

  public Error(): string {
    let into = 'Go value'
    if (this.Struct !== '' || this.Field !== '') {
      // A path that ends in a number is likely that of an element.
      const isField = !/(?:^|\.)\d+$/.test(this.Field)
      into = `${isField ? 'Go struct field ' : ''}${this.Struct}.${this.Field}`
    }
    const err = this.Err === null ? '' : ': ' + this.Err.Error()
    return `json: cannot unmarshal ${this.Value} into ${into} of type ${this.Type?.String()}${err}`
  }

  public Unwrap(): $.GoError {
    return this.Err
  }
}

$.registerErrorType(
  'json.UnmarshalTypeError',
  UnmarshalTypeError,
  [
    field(0, 'Value', string),
    field(1, 'Type', 'reflect.Type'),
    field(2, 'Offset', int64),
    field(3, 'Struct', string),
    field(4, 'Field', string),
    field(5, 'Err', 'error'),
  ],
  [unwrap],
)

export class UnsupportedTypeError {
  public Type: reflect.Type | null

  constructor(init?: Partial<{ Type: reflect.Type | null }>) {
    this.Type = init?.Type ?? null
  }

  public Error(): string {
    return 'json: unsupported type: ' + this.Type?.String()
  }
}

$.registerErrorType('json.UnsupportedTypeError', UnsupportedTypeError, [
  field(0, 'Type', 'reflect.Type'),
])

export class UnsupportedValueError {
  public Value: unknown
  public Str: string

  constructor(init?: Partial<{ Value: unknown; Str: string }>) {
    this.Value = init?.Value ?? null
    this.Str = init?.Str ?? ''
  }

  public Error(): string {
    return 'json: unsupported value: ' + this.Str
  }
}

$.registerErrorType('json.UnsupportedValueError', UnsupportedValueError, [
  field(0, 'Value', 'reflect.Value'),
  field(1, 'Str', string),
])

// goError returns what was thrown as a Go error. Only Go errors are meant to
// be caught: anything else, such as a panic of a method, is thrown again.
export function goError(err: unknown): $.GoError {
  if (
    typeof err === 'object' &&
    err !== null &&
    'Error' in err &&
    typeof err.Error === 'function' &&
    !(err instanceof Error)
  ) {
    return err as $.GoError
  }
  throw err
}
