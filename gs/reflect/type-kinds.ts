import * as $ from '@goscript/builtin/index.js'
import type * as iter from '@goscript/iter/index.js'
import {
  Kind_String,
  Method,
  StructField,
  type ChanDir,
  type Kind,
  type ReflectValue,
} from './types.js'
import {
  Array,
  Bool,
  Complex128,
  Complex64,
  Float32,
  Float64,
  Func,
  Int,
  Int16,
  Int32,
  Int64,
  Int8,
  Interface,
  Map,
  Ptr,
  Slice,
  Struct,
  Uint,
  Uint16,
  Uint32,
  Uint64,
  Uint8,
  Uintptr,
  UnsafePointer,
  nonChanTypePanic,
  nonFunctionTypePanic,
  nonStructTypePanic,
  reflectInternalHooks,
  rtype,
  typeCanSeq,
  typeCanSeq2,
  typeFieldByIndex,
  typeFieldsSeq,
  typeInsSeq,
  typeMethodsSeq,
  typeOutsSeq,
  typeOverflowComplex,
  type Type,
} from './type-core.js'
import {
  mergeMethodSignatureList,
  runtimeTypeString,
  typeAlignment,
  typeAssignableTo,
  typeConvertibleTo,
  typeFieldByName,
  typeFieldByNameFunc,
  typeImplementsInterface,
  typeMethod,
  typeMethodByName,
  visibleMethods,
  typeNameName,
} from './type-composite.js'
import type { Value } from './type-value.js'

// BasicType Basic type implementation - exported for compatibility.
export class BasicType implements Type {
  constructor(
    private _kind: Kind,
    private _name: string,
    private _size: number = 8,
    private _typeName: string = '',
    private _methods: $.MethodSignature[] = [],
  ) {}

  public String(): string {
    return $.goTypeString(this.runtimeString())
  }

  public runtimeString(): string {
    return this._typeName || this._name
  }

  public Kind(): Kind {
    return this._kind
  }

  public underlyingName(): string {
    return Kind_String(this._kind)
  }

  public Comparable(): boolean {
    return this._kind !== Func && this._kind !== Map && this._kind !== Slice
  }

  public Size(): number {
    return this._size
  }

  public Elem(): Type {
    throw new Error(`reflect: Elem of invalid type ${this._name}`)
  }

  public NumField(): number {
    return nonStructTypePanic('NumField', this)
  }

  public NumIn(): number {
    return nonFunctionTypePanic('NumIn', this)
  }

  public In(_i: number): Type {
    return nonFunctionTypePanic('In', this)
  }

  public NumOut(): number {
    return nonFunctionTypePanic('NumOut', this)
  }

  public Out(_i: number): Type {
    return nonFunctionTypePanic('Out', this)
  }

  public IsVariadic(): boolean {
    return nonFunctionTypePanic('IsVariadic', this)
  }

  public PkgPath(): string {
    if (this._kind === UnsafePointer) return 'unsafe'
    return this._typeName ? $.typePackagePath(this._typeName) : ''
  }

  public Name(): string {
    if (this._typeName) {
      return typeNameName(this._typeName)
    }
    // Basic types have names like 'int', 'string', etc.
    return this._kind === UnsafePointer ? 'Pointer' : this._name
  }

  public Field(_i: number): StructField {
    return nonStructTypePanic('Field', this)
  }

  public FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }

  public FieldByName(name: string): [StructField, boolean] {
    return typeFieldByName(this, name)
  }

  public FieldByNameFunc(
    match: (name: string) => boolean,
  ): [StructField, boolean] {
    return typeFieldByNameFunc(this, match)
  }

  public Key(): Type {
    throw new Error(`reflect: Key of non-map type ${this._name}`)
  }

  public Implements(u: Type | null): boolean {
    return typeImplementsInterface(this, u)
  }

  public AssignableTo(u: Type | null): boolean {
    return typeAssignableTo(this, u)
  }

  public ConvertibleTo(u: Type | null): boolean {
    return typeConvertibleTo(this, u)
  }

  public common?(): rtype {
    return new rtype(this._kind)
  }

  public OverflowInt(x: bigint): boolean {
    const k = this._kind
    switch (k) {
      case Int8:
        return x < -128n || x > 127n
      case Int16:
        return x < -32768n || x > 32767n
      case Int32:
        return x < -2147483648n || x > 2147483647n
      case Int:
      case Int64:
        return false
      default:
        throw new Error(
          'reflect: call of reflect.Type.OverflowInt on ' +
            Kind_String(k) +
            ' Type',
        )
    }
  }

  public OverflowUint(x: bigint): boolean {
    const k = this._kind
    switch (k) {
      case Uint8:
        return x < 0n || x > 255n
      case Uint16:
        return x < 0n || x > 65535n
      case Uint32:
        return x < 0n || x > 4294967295n
      case Uint:
      case Uint64:
      case Uintptr:
        return false
      default:
        throw new Error(
          'reflect: call of reflect.Type.OverflowUint on ' +
            Kind_String(k) +
            ' Type',
        )
    }
  }

  public OverflowFloat(x: number): boolean {
    const k = this._kind
    if (k === Float32) {
      const f32max = 3.4028234663852886e38
      return Math.abs(x) > f32max && !isNaN(x) && !!isFinite(x)
    }
    if (k === Float64) {
      return false
    }
    throw new Error(
      'reflect: call of reflect.Type.OverflowFloat on ' +
        Kind_String(k) +
        ' Type',
    )
  }

  public Align(): number {
    return typeAlignment(this)
  }

  public FieldAlign(): number {
    return typeAlignment(this)
  }

  public OverflowComplex(x: $.Complex): boolean {
    return typeOverflowComplex(this, x)
  }

  public Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }

  public Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }

  public Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }

  public Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }

  public NumMethod(): number {
    return visibleMethods(this).length
  }
  public Method(i: number): Method {
    return typeMethod(this, i)
  }
  public MethodByName(name: string): [Method, boolean] {
    return typeMethodByName(this, name)
  }

  public methodSignatures(): $.MethodSignature[] {
    return this._methods
  }

  public mergeMethodSignatures(methods: $.MethodSignature[]): void {
    this._methods = mergeMethodSignatureList(this._methods, methods)
  }

  public Len(): number {
    throw new Error(
      'reflect: call of reflect.Type.Len on ' +
        Kind_String(this._kind) +
        ' Type',
    )
  }

  public Bits(): number {
    const k = this._kind
    switch (k) {
      case Bool:
        return 1
      case Int8:
      case Uint8:
        return 8
      case Int16:
      case Uint16:
        return 16
      case Int32:
      case Uint32:
      case Float32:
        return 32
      case Int64:
      case Uint64:
      case Float64:
        return 64
      case Complex64:
        return 64
      case Complex128:
        return 128
      case Int:
      case Uint:
      case Uintptr:
        return 64 // Assuming 64-bit architecture
      default:
        throw new Error(
          'reflect: call of reflect.Type.Bits on ' + Kind_String(k) + ' Type',
        )
    }
  }

  public ChanDir(): ChanDir {
    return nonChanTypePanic(this)
  }

  public CanSeq(): boolean {
    return typeCanSeq(this)
  }

  public CanSeq2(): boolean {
    return typeCanSeq2(this)
  }
}

// Slice type implementation
export class SliceType implements Type {
  constructor(
    private _elemType: Type,
    private _typeName: string = '',
  ) {}

  public String(): string {
    return $.goTypeString(this.runtimeString())
  }

  public runtimeString(): string {
    return this._typeName || '[]' + runtimeTypeString(this._elemType)
  }

  public Kind(): Kind {
    return Slice
  }

  public Comparable(): boolean {
    return false
  }

  public Size(): number {
    return 24 // slice header size
  }

  public Elem(): Type {
    return this._elemType
  }

  public NumField(): number {
    return nonStructTypePanic('NumField', this)
  }

  public NumIn(): number {
    return nonFunctionTypePanic('NumIn', this)
  }

  public In(_i: number): Type {
    return nonFunctionTypePanic('In', this)
  }

  public NumOut(): number {
    return nonFunctionTypePanic('NumOut', this)
  }

  public Out(_i: number): Type {
    return nonFunctionTypePanic('Out', this)
  }

  public IsVariadic(): boolean {
    return nonFunctionTypePanic('IsVariadic', this)
  }

  public PkgPath(): string {
    return this._typeName ? $.typePackagePath(this._typeName) : ''
  }

  public Name(): string {
    if (!this._typeName) return ''
    return typeNameName(this._typeName)
  }

  public Field(_i: number): StructField {
    return nonStructTypePanic('Field', this)
  }

  public FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }

  public FieldByName(name: string): [StructField, boolean] {
    return typeFieldByName(this, name)
  }

  public FieldByNameFunc(
    match: (name: string) => boolean,
  ): [StructField, boolean] {
    return typeFieldByNameFunc(this, match)
  }

  public Key(): Type {
    throw new Error('reflect: Key of non-map type')
  }

  public Implements(u: Type | null): boolean {
    return typeImplementsInterface(this, u)
  }

  public AssignableTo(u: Type | null): boolean {
    return typeAssignableTo(this, u)
  }

  public ConvertibleTo(u: Type | null): boolean {
    return typeConvertibleTo(this, u)
  }

  public OverflowInt(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowInt on slice Type')
  }

  public OverflowUint(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowUint on slice Type')
  }

  public OverflowFloat(_x: number): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowFloat on slice Type')
  }

  public Align(): number {
    return typeAlignment(this)
  }

  public FieldAlign(): number {
    return typeAlignment(this)
  }

  public OverflowComplex(x: $.Complex): boolean {
    return typeOverflowComplex(this, x)
  }

  public Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }

  public Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }

  public Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }

  public Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }

  public NumMethod(): number {
    return visibleMethods(this).length
  }
  public Method(i: number): Method {
    return typeMethod(this, i)
  }
  public MethodByName(name: string): [Method, boolean] {
    return typeMethodByName(this, name)
  }

  public Len(): number {
    throw new Error('reflect: call of reflect.Type.Len on slice Type')
  }

  public Bits(): number {
    throw new Error('reflect: call of reflect.Type.Bits on slice Type')
  }

  public ChanDir(): ChanDir {
    return nonChanTypePanic(this)
  }

  public CanSeq(): boolean {
    return typeCanSeq(this)
  }

  public CanSeq2(): boolean {
    return typeCanSeq2(this)
  }
}

// Array type implementation
export class ArrayType implements Type {
  constructor(
    private _elemType: Type,
    private _len: number,
    private _typeName: string = '',
  ) {}

  public String(): string {
    return $.goTypeString(this.runtimeString())
  }

  public runtimeString(): string {
    return (
      this._typeName || `[${this._len}]${runtimeTypeString(this._elemType)}`
    )
  }

  public Kind(): Kind {
    return Array
  }

  public Comparable(): boolean {
    return this._elemType.Comparable()
  }

  public Size(): number {
    return this._elemType.Size() * this._len
  }

  public Elem(): Type {
    return this._elemType
  }

  public NumField(): number {
    return nonStructTypePanic('NumField', this)
  }

  public NumIn(): number {
    return nonFunctionTypePanic('NumIn', this)
  }

  public In(_i: number): Type {
    return nonFunctionTypePanic('In', this)
  }

  public NumOut(): number {
    return nonFunctionTypePanic('NumOut', this)
  }

  public Out(_i: number): Type {
    return nonFunctionTypePanic('Out', this)
  }

  public IsVariadic(): boolean {
    return nonFunctionTypePanic('IsVariadic', this)
  }

  public Len(): number {
    return this._len
  }

  public PkgPath(): string {
    return $.typePackagePath(this._typeName)
  }

  public Name(): string {
    return typeNameName(this._typeName)
  }

  public Field(_i: number): StructField {
    return nonStructTypePanic('Field', this)
  }

  public FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }

  public FieldByName(name: string): [StructField, boolean] {
    return typeFieldByName(this, name)
  }

  public FieldByNameFunc(
    match: (name: string) => boolean,
  ): [StructField, boolean] {
    return typeFieldByNameFunc(this, match)
  }

  public Key(): Type {
    throw new Error('reflect: Key of non-map type')
  }

  public Implements(u: Type | null): boolean {
    return typeImplementsInterface(this, u)
  }

  public AssignableTo(u: Type | null): boolean {
    return typeAssignableTo(this, u)
  }

  public ConvertibleTo(u: Type | null): boolean {
    return typeConvertibleTo(this, u)
  }

  public common?(): rtype {
    return new rtype(this.Kind())
  }

  public OverflowInt(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowInt on array Type')
  }

  public OverflowUint(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowUint on array Type')
  }

  public OverflowFloat(_x: number): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowFloat on array Type')
  }

  public Align(): number {
    return typeAlignment(this)
  }

  public FieldAlign(): number {
    return typeAlignment(this)
  }

  public OverflowComplex(x: $.Complex): boolean {
    return typeOverflowComplex(this, x)
  }

  public Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }

  public Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }

  public Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }

  public Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }

  public NumMethod(): number {
    return visibleMethods(this).length
  }
  public Method(i: number): Method {
    return typeMethod(this, i)
  }
  public MethodByName(name: string): [Method, boolean] {
    return typeMethodByName(this, name)
  }

  public Bits(): number {
    throw new Error('reflect: call of reflect.Type.Bits on array Type')
  }

  public ChanDir(): ChanDir {
    return nonChanTypePanic(this)
  }

  public CanSeq(): boolean {
    return typeCanSeq(this)
  }

  public CanSeq2(): boolean {
    return typeCanSeq2(this)
  }
}

// Pointer type implementation
export class PointerType implements Type {
  constructor(
    private _elemType: Type,
    private _methods: $.MethodSignature[] = [],
    private _typeName: string = '',
  ) {}

  public String(): string {
    return $.goTypeString(this.runtimeString())
  }

  public runtimeString(): string {
    return this._typeName || '*' + runtimeTypeString(this._elemType)
  }

  public Kind(): Kind {
    return Ptr
  }

  public Comparable(): boolean {
    return true
  }

  public Size(): number {
    return 8 // pointer size
  }

  public Elem(): Type {
    return this._elemType
  }

  public NumField(): number {
    return nonStructTypePanic('NumField', this)
  }

  public NumIn(): number {
    return nonFunctionTypePanic('NumIn', this)
  }

  public In(_i: number): Type {
    return nonFunctionTypePanic('In', this)
  }

  public NumOut(): number {
    return nonFunctionTypePanic('NumOut', this)
  }

  public Out(_i: number): Type {
    return nonFunctionTypePanic('Out', this)
  }

  public IsVariadic(): boolean {
    return nonFunctionTypePanic('IsVariadic', this)
  }

  public PkgPath(): string {
    return this._typeName ? $.typePackagePath(this._typeName) : ''
  }

  public Name(): string {
    return this._typeName ? typeNameName(this._typeName) : ''
  }

  public Field(_i: number): StructField {
    return nonStructTypePanic('Field', this)
  }

  public FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }

  public FieldByName(name: string): [StructField, boolean] {
    return typeFieldByName(this, name)
  }

  public FieldByNameFunc(
    match: (name: string) => boolean,
  ): [StructField, boolean] {
    return typeFieldByNameFunc(this, match)
  }

  public Key(): Type {
    throw new Error('reflect: Key of non-map type')
  }

  public Implements(u: Type | null): boolean {
    return typeImplementsInterface(this, u)
  }

  public AssignableTo(u: Type | null): boolean {
    return typeAssignableTo(this, u)
  }

  public ConvertibleTo(u: Type | null): boolean {
    return typeConvertibleTo(this, u)
  }

  public common?(): rtype {
    return new rtype(this.Kind())
  }

  public OverflowInt(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowInt on pointer Type')
  }

  public OverflowUint(_x: bigint): boolean {
    throw new Error(
      'reflect: call of reflect.Type.OverflowUint on pointer Type',
    )
  }

  public OverflowFloat(_x: number): boolean {
    throw new Error(
      'reflect: call of reflect.Type.OverflowFloat on pointer Type',
    )
  }

  public Align(): number {
    return typeAlignment(this)
  }

  public FieldAlign(): number {
    return typeAlignment(this)
  }

  public OverflowComplex(x: $.Complex): boolean {
    return typeOverflowComplex(this, x)
  }

  public Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }

  public Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }

  public Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }

  public Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }

  public NumMethod(): number {
    return visibleMethods(this).length
  }
  public Method(i: number): Method {
    return typeMethod(this, i)
  }
  public MethodByName(name: string): [Method, boolean] {
    return typeMethodByName(this, name)
  }

  public methodSignatures(): $.MethodSignature[] {
    return this._methods
  }

  public mergeMethodSignatures(methods: $.MethodSignature[]): void {
    this._methods = mergeMethodSignatureList(this._methods, methods)
  }

  public Len(): number {
    throw new Error('reflect: call of reflect.Type.Len on pointer Type')
  }

  public Bits(): number {
    throw new Error('reflect: call of reflect.Type.Bits on pointer Type')
  }

  public ChanDir(): ChanDir {
    return nonChanTypePanic(this)
  }

  public CanSeq(): boolean {
    return typeCanSeq(this)
  }

  public CanSeq2(): boolean {
    return typeCanSeq2(this)
  }
}

// Function type implementation
export interface FunctionTypeDescriptor {
  name?: string
  signature?: string
  params?: Type[]
  results?: Type[]
  variadic?: boolean
  methods?: $.MethodSignature[]
}

export class FunctionType implements Type {
  private _name: string
  private _signature: string
  private _params: Type[]
  private _results: Type[]
  private _variadic: boolean
  private _hasSignature: boolean
  private _methods: $.MethodSignature[]

  constructor(signatureOrDescriptor: string | FunctionTypeDescriptor) {
    if (typeof signatureOrDescriptor === 'string') {
      this._name = ''
      this._signature = signatureOrDescriptor
      this._params = []
      this._results = []
      this._variadic = false
      this._hasSignature = false
      this._methods = []
      return
    }

    this._name = signatureOrDescriptor.name ?? ''
    this._params = signatureOrDescriptor.params ?? []
    this._results = signatureOrDescriptor.results ?? []
    this._variadic = signatureOrDescriptor.variadic ?? false
    this._hasSignature =
      signatureOrDescriptor.signature !== undefined ||
      signatureOrDescriptor.params !== undefined ||
      signatureOrDescriptor.results !== undefined
    this._methods = signatureOrDescriptor.methods ?? []
    this._signature =
      signatureOrDescriptor.signature ??
      formatFunctionSignature(this._params, this._results, this._variadic)
  }

  public String(): string {
    return $.goTypeString(this.runtimeString())
  }

  public runtimeString(): string {
    return this._name !== '' ? this._name : this._signature
  }

  public Kind(): Kind {
    return Func
  }

  public Comparable(): boolean {
    return false
  }

  public Size(): number {
    return 8 // function pointer size
  }

  public Elem(): Type {
    throw new Error('reflect: Elem of invalid type')
  }

  public NumField(): number {
    return nonStructTypePanic('NumField', this)
  }

  public NumIn(): number {
    return this._params.length
  }

  public In(i: number): Type {
    if (i < 0 || i >= this._params.length) {
      throw new Error(
        `reflect: In index out of range [${i}] with length ${this._params.length}`,
      )
    }
    return this._params[i]
  }

  public NumOut(): number {
    return this._results.length
  }

  public Out(i: number): Type {
    if (i < 0 || i >= this._results.length) {
      throw new Error(
        `reflect: Out index out of range [${i}] with length ${this._results.length}`,
      )
    }
    return this._results[i]
  }

  public IsVariadic(): boolean {
    return this._variadic
  }

  public PkgPath(): string {
    return this._name !== '' ? $.typePackagePath(this._name) : ''
  }

  public Name(): string {
    if (this._name !== '') {
      return typeNameName(this._name)
    }
    return ''
  }

  public Field(_i: number): StructField {
    return nonStructTypePanic('Field', this)
  }

  public FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }

  public FieldByName(name: string): [StructField, boolean] {
    return typeFieldByName(this, name)
  }

  public FieldByNameFunc(
    match: (name: string) => boolean,
  ): [StructField, boolean] {
    return typeFieldByNameFunc(this, match)
  }

  public Key(): Type {
    throw new Error('reflect: Key of non-map type')
  }

  public Implements(u: Type | null): boolean {
    return typeImplementsInterface(this, u)
  }

  public AssignableTo(u: Type | null): boolean {
    return typeAssignableTo(this, u)
  }

  public ConvertibleTo(u: Type | null): boolean {
    return typeConvertibleTo(this, u)
  }

  public common?(): rtype {
    return new rtype(this.Kind())
  }

  public OverflowInt(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowInt on func Type')
  }

  public OverflowUint(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowUint on func Type')
  }

  public OverflowFloat(_x: number): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowFloat on func Type')
  }

  public Align(): number {
    return typeAlignment(this)
  }

  public FieldAlign(): number {
    return typeAlignment(this)
  }

  public OverflowComplex(x: $.Complex): boolean {
    return typeOverflowComplex(this, x)
  }

  public Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }

  public Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }

  public Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }

  public Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }

  public NumMethod(): number {
    return visibleMethods(this).length
  }
  public Method(i: number): Method {
    return typeMethod(this, i)
  }
  public MethodByName(name: string): [Method, boolean] {
    return typeMethodByName(this, name)
  }

  public methodSignatures(): $.MethodSignature[] {
    return this._methods
  }

  public mergeMethodSignatures(methods: $.MethodSignature[]): void {
    this._methods = mergeMethodSignatureList(this._methods, methods)
  }

  public mergeSignature(source: FunctionType): void {
    if (!source._hasSignature || this._hasSignature) {
      return
    }
    this._params = source._params
    this._results = source._results
    this._variadic = source._variadic
    this._signature = source._signature
    this._hasSignature = true
  }

  public Len(): number {
    throw new Error('reflect: call of reflect.Type.Len on func Type')
  }

  public Bits(): number {
    throw new Error('reflect: call of reflect.Type.Bits on func Type')
  }

  public ChanDir(): ChanDir {
    return nonChanTypePanic(this)
  }

  public CanSeq(): boolean {
    return typeCanSeq(this)
  }

  public CanSeq2(): boolean {
    return typeCanSeq2(this)
  }
}

export function formatFunctionSignature(
  params: Type[],
  results: Type[],
  variadic: boolean,
): string {
  const paramStrings = params.map((param, index) => {
    const typeName = runtimeTypeString(param)
    if (!variadic || index !== params.length - 1) {
      return typeName
    }
    if (typeName.startsWith('[]')) {
      return '...' + typeName.slice(2)
    }
    return '...' + typeName
  })
  let signature = `func(${paramStrings.join(', ')})`
  if (results.length === 1) {
    signature += ` ${runtimeTypeString(results[0])}`
  } else if (results.length > 1) {
    signature += ` (${results.map((result) => runtimeTypeString(result)).join(', ')})`
  }
  return signature
}

export async function callReflectFunction(
  fn: (...args: unknown[]) => unknown | Promise<unknown>,
  fnType: Type,
  inArgs: $.Slice<Value>,
  op: ReflectCallOp,
): Promise<$.Slice<Value>> {
  // A function with a twin is called through it, which awaits the function
  // values that reflection made among the arguments.
  const args = $.asArray(inArgs)
  const rawArgs = reflectCallRawArgs(fnType, args, op)
  const result = await $.reflectTwin(fn)(...rawArgs)
  return normalizeReflectCallResults(fnType, result)
}

export type ReflectCallOp = 'Call' | 'CallSlice'

export function reflectCallRawArgs(
  fnType: Type,
  args: Value[],
  op: ReflectCallOp,
): unknown[] {
  if (op === 'CallSlice') {
    return reflectCallSliceRawArgs(fnType, args)
  }
  if (!fnType.IsVariadic()) {
    validateReflectCallInputCount(fnType, args.length)
    return args.map((arg, index) =>
      reflectCallValueInterface(op, arg, fnType.In(index), index),
    )
  }
  const fixedCount = fnType.NumIn() - 1
  if (args.length < fixedCount) {
    throw new Error('reflect: Call with too few input arguments')
  }
  const rawArgs: unknown[] = []
  for (let i = 0; i < fixedCount; i++) {
    rawArgs.push(reflectCallValueInterface(op, args[i], fnType.In(i), i))
  }
  const variadicElemType = fnType.In(fixedCount).Elem()
  const variadicValues = args.slice(fixedCount)
  for (let i = 0; i < variadicValues.length; i++) {
    const value = variadicValues[i]
    if (!value.IsValid()) {
      throw new Error(`reflect: ${op} using zero Value argument`)
    }
    if (!value.isAssignableTo(variadicElemType)) {
      throw new Error(
        `reflect: cannot use ${value.Type().String()} as type ${variadicElemType.String()} in ${op}`,
      )
    }
  }
  rawArgs.push(
    $.arrayToSlice(
      variadicValues.map((value) => valueForTarget(value, variadicElemType)),
    ),
  )
  return rawArgs
}

export function reflectCallSliceRawArgs(
  fnType: Type,
  args: Value[],
): unknown[] {
  if (!fnType.IsVariadic()) {
    throw new Error('reflect: CallSlice of non-variadic function')
  }
  const expected = fnType.NumIn()
  if (args.length < expected) {
    throw new Error('reflect: CallSlice with too few input arguments')
  }
  if (args.length > expected) {
    throw new Error('reflect: CallSlice with too many input arguments')
  }
  return args.map((arg, index) =>
    reflectCallValueInterface('CallSlice', arg, fnType.In(index), index),
  )
}

export function reflectCallValueInterface(
  op: ReflectCallOp,
  value: Value,
  target: Type,
  _index: number,
): unknown {
  if (!value.IsValid()) {
    throw new Error(`reflect: ${op} using zero Value argument`)
  }
  if (!value.isAssignableTo(target)) {
    throw new Error(
      `reflect: ${op} using ${value.Type().String()} as type ${target.String()}`,
    )
  }
  const arg = valueForTarget(value, target)

  // A hand-written function takes a struct for a pointer to it, not a reference
  // to a variable with one, as an argument whose methods it calls.
  if (
    $.isVarRef(arg) &&
    target.Kind() === Interface &&
    target.NumMethod() > 0
  ) {
    return $.isStructObject(arg.value) ? arg.value : arg
  }
  return arg
}

export function validateReflectCallInputCount(
  fnType: Type,
  actual: number,
): void {
  const expected = fnType.NumIn()
  if (actual < expected) {
    throw new Error('reflect: Call with too few input arguments')
  }
  if (actual > expected) {
    throw new Error('reflect: Call with too many input arguments')
  }
}

export function normalizeReflectCallResults(
  fnType: Type,
  result: unknown,
): $.Slice<Value> {
  const expected = fnType.NumOut()
  if (expected === 0) {
    if (result !== undefined) {
      throw new Error(
        'reflect: Call returned 1 results for function with 0 outputs',
      )
    }
    return $.makeSlice<Value>(0)
  }
  if (expected === 1) {
    return $.arrayToSlice([
      new reflectInternalHooks.Value!(result as ReflectValue, fnType.Out(0)),
    ])
  }
  if (!globalThis.Array.isArray(result)) {
    throw new Error(
      `reflect: Call returned 1 results for function with ${expected} outputs`,
    )
  }
  if (result.length !== expected) {
    throw new Error(
      `reflect: Call returned ${result.length} results for function with ${expected} outputs`,
    )
  }
  return $.arrayToSlice(
    result.map(
      (value, index) =>
        new reflectInternalHooks.Value!(
          value as ReflectValue,
          fnType.Out(index),
        ),
    ),
  )
}

export function MakeFunc(
  typ: Type | null,
  fn:
    | ((args: $.Slice<Value>) => $.Slice<Value> | Promise<$.Slice<Value>>)
    | null,
): Value {
  if (!typ || typ.Kind() !== Func) {
    throw new Error('reflect: call of MakeFunc with non-Func type')
  }
  if (typeof fn !== 'function') {
    throw new Error('reflect.MakeFunc: nil implementation')
  }
  const typeInfo = reflectInternalHooks.functionTypeInfoFromType!(typ)
  const wrapper = $.functionValue(async (...rawArgs: unknown[]) => {
    const args = makeFuncArgs(typ, rawArgs)
    const resultValues = $.asArray(await fn($.arrayToSlice(args)))
    validateMakeFuncResults(typ, resultValues)
    if (typ.NumOut() === 0) {
      return undefined
    }
    if (typ.NumOut() === 1) {
      return valueForTarget(resultValues[0], typ.Out(0))
    }
    return resultValues.map((value, index) =>
      valueForTarget(value, typ.Out(index)),
    )
  }, typeInfo)
  return new reflectInternalHooks.Value!(wrapper, typ)
}

export function makeFuncArgs(typ: Type, rawArgs: unknown[]): Value[] {
  validateReflectCallInputCount(typ, rawArgs.length)
  return rawArgs.map((arg, index) => {
    // An argument of a concrete type is a value of the parameter's type, such
    // as a struct object for a pointer to a struct; an interface argument has
    // its dynamic type.
    const target = typ.In(index)
    if (target.Kind() !== Interface) {
      return new reflectInternalHooks.Value!(arg as ReflectValue, target)
    }
    const value = reflectInternalHooks.ValueOf!(arg as ReflectValue)
    if (!value.Type().AssignableTo(target)) {
      throw new Error(
        `reflect.MakeFunc: cannot use ${value.Type().String()} as type ${target.String()} in argument ${index}`,
      )
    }
    return value
  })
}

export function validateMakeFuncResults(
  typ: Type,
  resultValues: Value[],
): void {
  const expected = typ.NumOut()
  if (resultValues.length !== expected) {
    throw new Error(
      `reflect.MakeFunc: returned ${resultValues.length} results for function with ${expected} outputs`,
    )
  }
  for (let i = 0; i < resultValues.length; i++) {
    const result = resultValues[i]
    if (!result.IsValid()) {
      throw new Error(`reflect.MakeFunc: returned zero Value for result ${i}`)
    }
    const target = typ.Out(i)
    if (!result.isAssignableTo(target)) {
      throw new Error(
        `reflect.MakeFunc: cannot use ${result.Type().String()} as type ${target.String()} in result ${i}`,
      )
    }
  }
}

// interfaceStoreValue returns the value of x to store in a variable of type
// target: boxed with its type when target is an interface, as the compiler
// boxes a value assigned to an interface, else x's value.
export function interfaceStoreValue(x: Value, target: Type): ReflectValue {
  if (target.Kind() === Interface && x.Kind() !== Interface) {
    return x.Interface()
  }
  return x.value
}

// valueForTarget returns the value v holds as passed to or returned from a
// function as the target type: boxed with its type for an interface target,
// and the raw value otherwise.
export function valueForTarget(value: Value, target: Type): unknown {
  const raw = value.Interface()
  if (target.Kind() === Interface) {
    return raw
  }
  return unwrapGoInterfaceBox(raw)
}

export function unwrapGoInterfaceBox(value: unknown): unknown {
  // A nil pointer, map, slice, func or chan is null outside an interface.
  if ($.isTypedNilValue(value)) {
    return null
  }
  if (
    value !== null &&
    value !== undefined &&
    typeof value === 'object' &&
    '__goValue' in value
  ) {
    return (value as { __goValue: unknown }).__goValue
  }
  return value
}

// genericMethodCall returns a function that calls method, a method of an
// instance of a generic struct type in its method table, on receiver. In the
// method's type in reflect, declared, which the generic type's class has, a
// parameter or result of a type parameter type is an interface, but the
// method takes and returns values of the type argument, as instance, the
// signature of the instantiated type, has them: such an argument is unboxed,
// and such a result is boxed with its type, as an interface holds it.
export function genericMethodCall(
  method: (receiver: any, ...args: any[]) => any,
  receiver: unknown,
  declared: $.MethodSignature | undefined,
  instance: $.MethodSignature | undefined,
): (...args: any[]) => any {
  // Find the parameters, before any variadic one, and the results that are
  // type parameters.
  const fixedArgs = (declared?.args.length ?? 0) - (declared?.variadic ? 1 : 0)
  const params: (Type | undefined)[] = []
  for (let i = 0; i < fixedArgs; i++) {
    params.push(typeArgumentType(declared?.args[i], instance?.args[i]))
  }
  const results = (declared?.returns ?? []).map((result, i) =>
    typeArgumentType(result, instance?.returns[i]),
  )

  // Without such parameters and results, the method is called as it is.
  if (!params.some(Boolean) && !results.some(Boolean)) {
    return (...args: any[]) => method(receiver, ...args)
  }

  // Otherwise its arguments are unboxed and its results boxed.
  const box = (value: unknown, i: number): unknown =>
    results[i] ?
      new reflectInternalHooks.Value!(
        value as ReflectValue,
        results[i]!,
      ).Interface()
    : value
  const boxResults = (out: unknown): unknown =>
    results.length > 1 ?
      (out as unknown[]).map((value, i) => box(value, i))
    : box(out, 0)
  return (...args: any[]) => {
    const unboxed = args.map((arg, i) =>
      params[i] ? unwrapGoInterfaceBox(arg) : arg,
    )
    const out = method(receiver, ...unboxed)
    return out instanceof Promise ? out.then(boxResults) : boxResults(out)
  }
}

// typeArgumentType returns the type of instance, a parameter or result of a
// method of an instantiated generic type, when declared, the same in the
// generic type's method, is of a type parameter type, which reflect takes
// for an interface, else undefined.
export function typeArgumentType(
  declared: $.MethodArg | undefined,
  instance: $.MethodArg | undefined,
): Type | undefined {
  if (declared === undefined || instance === undefined) {
    return undefined
  }
  const t = reflectInternalHooks.typeFromTypeInfo!(instance.type)
  if (
    reflectInternalHooks.typeFromTypeInfo!(declared.type).Kind() !== Interface
  ) {
    return undefined
  }
  return t.Kind() !== Interface ? t : undefined
}

// BoxingInfo is what Interface needs to know about a type to box a value
// of it.
export interface BoxingInfo {
  typeInfo: $.TypeInfo | string
  typeString: string
  namedType: boolean
  elemType: Type | null
  namedElemType: boolean
}

// boxedTypeString returns the type string that the compiler boxes a value with
// for a runtime type string of reflect, which writes struct{A int} without the
// spaces of struct { A int }.
function boxedTypeString(name: string): string {
  if (!name.includes('struct {')) return name
  return name
    .replaceAll('struct {}', 'struct{}')
    .replaceAll('struct { ', 'struct{')
    .replaceAll(' }', '}')
}

// boxingInfos caches the BoxingInfo of each type, with the version of the
// type registry it was worked out at: registering a type can name another.
export const boxingInfos = new WeakMap<Type, [number, BoxingInfo]>()

// boxingInfo returns the BoxingInfo of t: its type info and runtime name,
// and whether it, or the element of a pointer type, is named.
export function boxingInfo(t: Type): BoxingInfo {
  const version = $.typeRegistryVersion()
  const cached = boxingInfos.get(t)
  if (cached !== undefined && cached[0] === version) {
    return cached[1]
  }
  // The type info is made first: making it can register t, which can
  // change its runtime name.
  const typeInfo = reflectInternalHooks.typeInfoFromReflectType!(t)
  const typeString = boxedTypeString(runtimeTypeString(t))
  const elemType = t.Kind() === Ptr ? t.Elem() : null
  const info: BoxingInfo = {
    typeInfo,
    typeString,
    namedType:
      t.Name() !== '' &&
      typeString !== 'unsafe.Pointer' &&
      (t.PkgPath() !== '' || typeString.includes('.')),
    elemType,
    namedElemType:
      elemType !== null &&
      elemType.Name() !== '' &&
      (elemType.PkgPath() !== '' || runtimeTypeString(elemType).includes('.')),
  }
  boxingInfos.set(t, [version, info])
  return info
}

// genericInstanceMethodSet returns the method set of typ, a struct type or a
// pointer to one, when value, a value of typ, is an instance of a generic
// struct type, else undefined.
export function genericInstanceMethodSet(
  typ: Type,
  value: unknown,
): $.NamedValueMethods | undefined {
  // Only a struct or a pointer to one is an instance.
  const kind = typ.Kind()
  if (kind !== Struct && (kind !== Ptr || typ.Elem().Kind() !== Struct)) {
    return undefined
  }

  // A pointer has the methods of the pointer's method set.
  const target = $.isVarRef(value) ? value.value : value
  const sets = $.genericInstanceMethods(target)
  if (sets === undefined) {
    return undefined
  }
  return kind === Ptr ? sets.pointer : sets.value
}

// Map type implementation
export class MapType implements Type {
  constructor(
    private _keyType: Type,
    private _elemType: Type,
    private _typeName: string = '',
  ) {}

  public String(): string {
    return $.goTypeString(this.runtimeString())
  }

  public runtimeString(): string {
    return (
      this._typeName ||
      `map[${runtimeTypeString(this._keyType)}]${runtimeTypeString(this._elemType)}`
    )
  }

  public Kind(): Kind {
    return Map
  }

  public Comparable(): boolean {
    return false
  }

  public Size(): number {
    return 8 // map header size
  }

  public Elem(): Type {
    return this._elemType
  }

  public NumField(): number {
    return nonStructTypePanic('NumField', this)
  }

  public NumIn(): number {
    return nonFunctionTypePanic('NumIn', this)
  }

  public In(_i: number): Type {
    return nonFunctionTypePanic('In', this)
  }

  public NumOut(): number {
    return nonFunctionTypePanic('NumOut', this)
  }

  public Out(_i: number): Type {
    return nonFunctionTypePanic('Out', this)
  }

  public IsVariadic(): boolean {
    return nonFunctionTypePanic('IsVariadic', this)
  }

  public Key(): Type {
    return this._keyType
  }

  public PkgPath(): string {
    return $.typePackagePath(this._typeName)
  }

  public Name(): string {
    return typeNameName(this._typeName)
  }

  public Field(_i: number): StructField {
    return nonStructTypePanic('Field', this)
  }

  public FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }

  public FieldByName(name: string): [StructField, boolean] {
    return typeFieldByName(this, name)
  }

  public FieldByNameFunc(
    match: (name: string) => boolean,
  ): [StructField, boolean] {
    return typeFieldByNameFunc(this, match)
  }

  public Implements(u: Type | null): boolean {
    return typeImplementsInterface(this, u)
  }

  public AssignableTo(u: Type | null): boolean {
    return typeAssignableTo(this, u)
  }

  public ConvertibleTo(u: Type | null): boolean {
    return typeConvertibleTo(this, u)
  }

  public common?(): rtype {
    return new rtype(this.Kind())
  }

  public OverflowInt(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowInt on map Type')
  }

  public OverflowUint(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowUint on map Type')
  }

  public OverflowFloat(_x: number): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowFloat on map Type')
  }

  public Align(): number {
    return typeAlignment(this)
  }

  public FieldAlign(): number {
    return typeAlignment(this)
  }

  public OverflowComplex(x: $.Complex): boolean {
    return typeOverflowComplex(this, x)
  }

  public Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }

  public Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }

  public Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }

  public Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }

  public NumMethod(): number {
    return visibleMethods(this).length
  }
  public Method(i: number): Method {
    return typeMethod(this, i)
  }
  public MethodByName(name: string): [Method, boolean] {
    return typeMethodByName(this, name)
  }

  public Len(): number {
    throw new Error('reflect: call of reflect.Type.Len on map Type')
  }

  public Bits(): number {
    throw new Error('reflect: call of reflect.Type.Bits on map Type')
  }

  public ChanDir(): ChanDir {
    return nonChanTypePanic(this)
  }

  public CanSeq(): boolean {
    return typeCanSeq(this)
  }

  public CanSeq2(): boolean {
    return typeCanSeq2(this)
  }
}
