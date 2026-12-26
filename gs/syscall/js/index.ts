import * as $ from '@goscript/builtin/index.js'

export type Type = number

export const TypeUndefined: Type = 0
export const TypeNull: Type = 1
export const TypeBoolean: Type = 2
export const TypeNumber: Type = 3
export const TypeString: Type = 4
export const TypeSymbol: Type = 5
export const TypeObject: Type = 6
export const TypeFunction: Type = 7

const rawValueSentinel = Symbol('js.Value.raw')

function makeValue(raw: unknown): Value {
  return new Value(rawValueSentinel, raw)
}

export class Value {
  public _raw: unknown

  constructor(init?: Partial<{ raw: unknown }> | unknown, raw?: unknown) {
    if (init === rawValueSentinel) {
      this._raw = raw
      return
    }
    if (isRawInit(init)) {
      this._raw = init.raw
      return
    }
    this._raw = init
  }

  public clone(): Value {
    return makeValue(this._raw)
  }

  public Equal(w: Value): boolean {
    return this._raw === w._raw && !Number.isNaN(this._raw)
  }

  public IsUndefined(): boolean {
    return this._raw === undefined
  }

  public IsNull(): boolean {
    return this._raw === null
  }

  public IsNaN(): boolean {
    return typeof this._raw === 'number' && Number.isNaN(this._raw)
  }

  public Type(): Type {
    if (this._raw === undefined) {
      return TypeUndefined
    }
    if (this._raw === null) {
      return TypeNull
    }
    switch (typeof this._raw) {
      case 'boolean':
        return TypeBoolean
      case 'number':
        return TypeNumber
      case 'string':
        return TypeString
      case 'symbol':
        return TypeSymbol
      case 'function':
        return TypeFunction
      case 'object':
        return TypeObject
      default:
        $.panic('bad type')
    }
  }

  public Get(p: string): Value {
    this.requireObject('Value.Get')
    return makeValue((this._raw as Record<string, unknown>)[$.jsString(p)])
  }

  public Set(p: string, x: unknown): void {
    this.requireObject('Value.Set')
    Reflect.set(this._raw as object, $.jsString(p), rawValueOf(x))
  }

  public Delete(p: string): void {
    this.requireObject('Value.Delete')
    Reflect.deleteProperty(this._raw as object, $.jsString(p))
  }

  public Index(i: number): Value {
    this.requireObject('Value.Index')
    return makeValue((this._raw as Record<number, unknown>)[i])
  }

  public SetIndex(i: number, x: unknown): void {
    this.requireObject('Value.SetIndex')
    Reflect.set(this._raw as object, i, rawValueOf(x))
  }

  public Length(): number {
    this.requireObject('Value.SetIndex')
    return Number((this._raw as { length?: unknown }).length ?? 0)
  }

  public Call(m: string, ...args: unknown[]): Value {
    this.requireObject('Value.Call')
    m = $.jsString(m)
    const fn = (this._raw as Record<string, unknown>)[m]
    if (typeof fn !== 'function') {
      $.panic(
        'syscall/js: Value.Call: property ' +
          m +
          ' is not a function, got ' +
          Type_String(ValueOf(fn).Type()),
      )
    }
    let raw: unknown
    try {
      const len = args.length
      if (len === 0) {
        raw = fn.call(this._raw)
      } else {
        for (let i = 0; i < len; i++) {
          args[i] = rawValueOf(args[i])
        }
        raw = fn.apply(this._raw, args)
      }
    } catch (err) {
      if (err instanceof $.GoPanic) {
        throw err
      }
      panicJSError(err)
    }
    return makeValue(raw)
  }

  public Invoke(...args: unknown[]): Value {
    const fn = this._raw
    if (typeof fn !== 'function') {
      $.panic(new ValueError({ Method: 'Value.Invoke', Type: this.Type() }))
    }
    let raw: unknown
    try {
      const len = args.length
      if (len === 0) {
        raw = fn()
      } else {
        for (let i = 0; i < len; i++) {
          args[i] = rawValueOf(args[i])
        }
        raw = fn(...args)
      }
    } catch (err) {
      if (err instanceof $.GoPanic) {
        throw err
      }
      panicJSError(err)
    }
    return makeValue(raw)
  }

  public New(...args: unknown[]): Value {
    const fn = this._raw
    if (typeof fn !== 'function') {
      $.panic(new ValueError({ Method: 'Value.New', Type: this.Type() }))
    }
    let raw: unknown
    try {
      const len = args.length
      for (let i = 0; i < len; i++) {
        args[i] = rawValueOf(args[i])
      }
      raw = Reflect.construct(fn, args)
    } catch (err) {
      if (err instanceof $.GoPanic) {
        throw err
      }
      panicJSError(err)
    }
    return makeValue(raw)
  }

  public InstanceOf(t: Value): boolean {
    if (typeof t._raw !== 'function') {
      return false
    }
    return this._raw instanceof t._raw
  }

  public Float(): number {
    return this.number('Value.Float')
  }

  public Int(): number {
    return Math.trunc(this.number('Value.Int'))
  }

  public Bool(): boolean {
    if (typeof this._raw !== 'boolean') {
      $.panic(new ValueError({ Method: 'Value.Bool', Type: this.Type() }))
    }
    return this._raw
  }

  public Truthy(): boolean {
    return !!this._raw
  }

  public String(): string {
    switch (this.Type()) {
      case TypeString:
        // JavaScript text becomes a Go string of its UTF-8 bytes.
        return $.goString(this._raw as string)
      case TypeUndefined:
        return '<undefined>'
      case TypeNull:
        return '<null>'
      case TypeBoolean:
      case TypeNumber:
        return `<${Type_String(this.Type())}: ${String(this._raw)}>`
      case TypeSymbol:
        return '<symbol>'
      case TypeObject:
        return '<object>'
      case TypeFunction:
        return '<function>'
      default:
        $.panic('bad type')
    }
  }

  private requireObject(method: string): void {
    const raw = this._raw
    if (raw === null || (typeof raw !== 'object' && typeof raw !== 'function')) {
      $.panic(new ValueError({ Method: method, Type: this.Type() }))
    }
  }

  private number(method: string): number {
    if (typeof this._raw !== 'number') {
      $.panic(new ValueError({ Method: method, Type: this.Type() }))
    }
    return this._raw
  }
}

// EmbeddedValue forwards the method set of an embedded Value field, as Go
// promotes those methods on Error and Func.
abstract class EmbeddedValue {
  public abstract Value: Value

  public Equal(w: Value): boolean {
    return this.Value.Equal(w)
  }

  public IsUndefined(): boolean {
    return this.Value.IsUndefined()
  }

  public IsNull(): boolean {
    return this.Value.IsNull()
  }

  public IsNaN(): boolean {
    return this.Value.IsNaN()
  }

  public Type(): Type {
    return this.Value.Type()
  }

  public Get(p: string): Value {
    return this.Value.Get(p)
  }

  public Set(p: string, x: unknown): void {
    this.Value.Set(p, x)
  }

  public Delete(p: string): void {
    this.Value.Delete(p)
  }

  public Index(i: number): Value {
    return this.Value.Index(i)
  }

  public SetIndex(i: number, x: unknown): void {
    this.Value.SetIndex(i, x)
  }

  public Length(): number {
    return this.Value.Length()
  }

  public Call(m: string, ...args: unknown[]): Value {
    return this.Value.Call(m, ...args)
  }

  public Invoke(...args: unknown[]): Value {
    return this.Value.Invoke(...args)
  }

  public New(...args: unknown[]): Value {
    return this.Value.New(...args)
  }

  public InstanceOf(t: Value): boolean {
    return this.Value.InstanceOf(t)
  }

  public Float(): number {
    return this.Value.Float()
  }

  public Int(): number {
    return this.Value.Int()
  }

  public Bool(): boolean {
    return this.Value.Bool()
  }

  public Truthy(): boolean {
    return this.Value.Truthy()
  }

  public String(): string {
    return this.Value.String()
  }
}

let panicJSError: (err: unknown) => never

const jsFuncMarker = Symbol('js.Func')

export class Error extends EmbeddedValue {
  public Value: Value

  constructor(init?: Partial<Error>) {
    super()
    this.Value = init?.Value?.clone() ?? new Value({ raw: undefined })
  }

  public clone(): Error {
    return new Error({ Value: this.Value })
  }

  public Error(): string {
    return `JavaScript error: ${this.Value.Get('message').String()}`
  }
}

panicJSError = (err: unknown): never => {
  const thrown = $.markAsStructValue(
    new Error({ Value: new Value({ raw: err }) }),
  )
  $.panic($.interfaceValue(thrown, 'js.Error', 'js.Error'))
}

export class ValueError {
  public Method: string
  public Type: Type

  constructor(init?: Partial<ValueError>) {
    this.Method = init?.Method ?? ''
    this.Type = init?.Type ?? TypeUndefined
  }

  public clone(): ValueError {
    return new ValueError({ Method: this.Method, Type: this.Type })
  }

  public Error(): string {
    return `syscall/js: call of ${this.Method} on ${Type_String(this.Type)}`
  }
}

export class Func extends EmbeddedValue {
  public readonly [jsFuncMarker] = true
  public Value: Value
  private _released = false

  constructor(
    init?: Partial<Func> & {
      fn?: ((this$: Value, args: $.Slice<Value>) => unknown) | null
    },
  ) {
    super()
    const fn = init?.fn
    this.Value =
      init?.Value?.clone() ??
      new Value({
        raw: function (this: unknown, ...args: unknown[]) {
          if (fn === undefined) {
            return undefined
          }
          if (fn === null) {
            throw new globalThis.Error(
              'runtime error: invalid memory address or nil pointer dereference',
            )
          }
          const result = fn(
            new Value({ raw: this }),
            args.map((arg) => new Value({ raw: arg })) as $.Slice<Value>,
          )
          // A function that suspends returns a promise, which JavaScript
          // receives in place of the result. The function has run up to its
          // first suspension, as in an event handler that must act at once.
          if (result instanceof Promise) {
            return result.then((value) => ValueOf(value)._raw)
          }
          return ValueOf(result)._raw
        },
      })
  }

  public clone(): Func {
    return new Func({ Value: this.Value })
  }

  public Release(): void {
    this._released = true
  }
}

export function Undefined(): Value {
  return new Value({ raw: undefined })
}

export function Null(): Value {
  return makeValue(null)
}

export function Global(): Value {
  return makeValue(globalThis)
}

function rawValueOf(x: unknown): unknown {
  if (x === null || x === undefined) {
    return null
  }
  const t = typeof x
  if (t === 'number' || t === 'boolean') {
    return x
  }
  if (t === 'string') {
    return $.jsString(x as string)
  }
  if (t === 'bigint') {
    return Number(x)
  }
  if (x instanceof Value) {
    return x._raw
  }
  if (x instanceof EmbeddedValue && jsFuncMarker in x) {
    return x.Value._raw
  }
  if ($.isTypedNilValue(x)) {
    if (x.__goType.startsWith('[]')) {
      return []
    }
    if (x.__goType.startsWith('map[')) {
      return {}
    }
    return null
  }
  if (isGoInterfaceValue(x)) {
    return rawValueOf(x.__goValue)
  }
  const typed = $.typedElements(x)
  if (typed !== undefined) {
    return typed
  }
  if ($.isArrayOrGoSlice(x)) {
    return x.map((item) => rawValueOf(item))
  }
  if (x instanceof Map) {
    const out: Record<string, unknown> = {}
    for (const [key, value] of x.entries()) {
      out[typeof key === 'string' ? $.jsString(key) : String(key)] =
        rawValueOf(value)
    }
    return out
  }
  return x
}

export function ValueOf(x: unknown): Value {
  return makeValue(rawValueOf(x))
}

function isGoInterfaceValue(value: unknown): value is { __goValue: unknown } {
  return (
    value !== null &&
    typeof value === 'object' &&
    '__goValue' in value &&
    typeof (value as { __goType?: unknown }).__goType === 'string'
  )
}

// FuncOf returns a function that JavaScript can call, which calls fn. If fn
// suspends, as on a channel operation or a mutex, the call returns a promise
// that resolves to its result.
export function FuncOf(
  fn: ((this$: Value, args: $.Slice<Value>) => unknown) | null,
): Func {
  return new Func({ fn })
}

export function Type_String(t: Type): string {
  switch (t) {
    case TypeUndefined:
      return 'undefined'
    case TypeNull:
      return 'null'
    case TypeBoolean:
      return 'boolean'
    case TypeNumber:
      return 'number'
    case TypeString:
      return 'string'
    case TypeSymbol:
      return 'symbol'
    case TypeObject:
      return 'object'
    case TypeFunction:
      return 'function'
    default:
      $.panic('bad type')
  }
}

export function Type_isObject(t: Type): boolean {
  return t === TypeObject || t === TypeFunction
}

export function CopyBytesToGo(dst: $.Bytes | null, src: Value): number {
  const bytes = sourceBytes(src)
  const n = Math.min($.len(dst), bytes.length)
  if (dst instanceof Uint8Array) {
    dst.set(bytes.subarray(0, n), 0)
    return n
  }
  const arr = $.asArray(dst)
  for (let i = 0; i < n; i++) {
    arr[i] = bytes[i]
  }
  return n
}

export function CopyBytesToJS(dst: Value, src: $.Bytes | null): number {
  const target = dstRawBytes(dst)
  const bytes =
    src instanceof Uint8Array ? src : Uint8Array.from($.asArray(src))
  const n = Math.min(target.length, bytes.length)
  target.set(bytes.subarray(0, n), 0)
  return n
}

function sourceBytes(src: Value): Uint8Array {
  const raw = srcRaw(src)
  if (raw instanceof Uint8Array || raw instanceof Uint8ClampedArray) {
    return raw instanceof Uint8Array ? raw : (
        new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength)
      )
  }
  $.panic(
    'syscall/js: CopyBytesToGo: expected src to be a Uint8Array or Uint8ClampedArray',
  )
}

function dstRawBytes(dst: Value): Uint8Array | Uint8ClampedArray {
  const raw = srcRaw(dst)
  if (raw instanceof Uint8Array || raw instanceof Uint8ClampedArray) {
    return raw
  }
  $.panic(
    'syscall/js: CopyBytesToJS: expected dst to be a Uint8Array or Uint8ClampedArray',
  )
}

function srcRaw(value: Value): unknown {
  return (value as { _raw: unknown })._raw
}

function isRawInit(value: unknown): value is { raw: unknown } {
  return (
    typeof value === 'object' &&
    value !== null &&
    Object.prototype.hasOwnProperty.call(value, 'raw')
  )
}
