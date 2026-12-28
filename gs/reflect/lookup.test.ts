import { describe, expect, it } from 'vitest'
import * as $ from '@goscript/builtin/index.js'
import {
  MapOf,
  New,
  StructField,
  StructOf,
  type Type,
  TypeOf,
  ValueOf,
  Zero,
} from './index.js'

const int = TypeOf(0)!
const struct = (...fields: [name: string, type: Type, anonymous?: boolean][]) =>
  StructOf(
    $.arrayToSlice(
      fields.map(
        ([Name, type, Anonymous = false]) =>
          new StructField({ Name, Type: type, Anonymous }),
      ),
    ),
  )
const index = (t: Type, name: string) => {
  const [field, ok] = t.FieldByName(name)
  return ok ? $.asArray(field.Index) : undefined
}

describe('finding fields and methods', () => {
  const inner = struct(['A', int], ['B', int])
  const other = struct(['B', int], ['C', int])
  const outer = struct(
    ['Inner', inner, true],
    ['Other', other, true],
    ['A', int],
  )

  it('prefers the shallowest field and drops ambiguous ones', () => {
    expect(index(outer, 'A')).toEqual([2])
    expect(index(outer, 'C')).toEqual([1, 1])
    expect(index(outer, 'B')).toBeUndefined()
    expect(index(outer, 'X')).toBeUndefined()
  })

  it('matches one level at a time with FieldByNameFunc', () => {
    const find = (names: string) => {
      const [field, ok] = outer.FieldByNameFunc((name) => names.includes(name))
      return ok ? field.Name : undefined
    }
    expect(find('AC')).toBe('A')
    expect(find('C')).toBe('C')
    expect(find('BC')).toBeUndefined()
  })

  it('panics with the type or kind for anything but a struct', () => {
    expect(() => int.FieldByName('A')).toThrow(
      'reflect: FieldByName of non-struct type int',
    )
    expect(() => int.NumField()).toThrow(
      'reflect: NumField of non-struct type int',
    )
    expect(() => ValueOf(1).FieldByName('A')).toThrow(
      'reflect: call of reflect.Value.FieldByName on int Value',
    )
    expect(() => MapOf(int, int).FieldByIndex($.arrayToSlice([0]))).toThrow(
      'reflect: FieldByIndex of non-struct type map[int]int',
    )
  })

  it('reports a nil embedded pointer', () => {
    const pointer = New(inner).Type()
    const v = Zero(struct(['P', pointer]))
    const path = $.arrayToSlice([0, 0])
    expect(v.FieldByIndexErr(path)[1]?.Error()).toContain(
      'indirection through nil pointer to embedded struct field',
    )
    expect(() => v.FieldByIndex(path)).toThrow(
      'reflect: indirection through nil pointer to embedded struct',
    )
  })

  it('finds no unexported or missing methods', () => {
    const [method, ok] = int.MethodByName('String')
    expect(ok).toBe(false)
    expect(method.Type).toBeNull()
    expect(ValueOf(1).MethodByName('String').IsValid()).toBe(false)
    expect(() => ValueOf(1).Method(0)).toThrow(
      'reflect: Method index out of range',
    )
  })

  it('shows the promoted method at the shallowest level', () => {
    // Deep has M from a field that it embeds, and Near declares its own.
    const method = () => $.methodSignature('M', [], [])
    const register = (name: string, embeds?: string) => {
      const ctor = class {}
      $.registerStructType(
        name,
        new ctor(),
        [method()],
        ctor,
        embeds ?
          [
            $.structField(embeds.slice(5), embeds, [0], 0, true, {
              anonymous: true,
            }),
          ]
        : [],
      )
    }
    register('main.Base')
    register('main.Deep', 'main.Base')
    register('main.Near')
    // The compiler tells which field gives the type the method.
    const both = TypeOf(
      $.anonymousStructValue(
        { Deep: {}, Near: {} },
        {
          kind: $.TypeKind.Struct,
          methods: [$.promotedMethod('Near', method())],
          fields: ['Deep', 'Near'].map((name, i) =>
            $.structField(name, `main.${name}`, [i], 0, true, {
              anonymous: true,
            }),
          ),
        },
      ),
    )!

    expect(both.NumMethod()).toBe(1)
    expect(both.Method(0).Name).toBe('M')
  })
})
