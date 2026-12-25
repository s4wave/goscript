import { describe, expect, it } from 'vitest'

import {
  TypeKind,
  arrayToSlice,
  asArray,
  isOwnedPointerHandle,
  registerStructType,
} from '../builtin/index.js'
import { New, NewAt, TypeOf, ValueOf } from './index.js'

class Person {
  public Name = 'Ada'
  public Count = 3

  public String(): string {
    return this.Name
  }
}

describe('reflect struct field access', () => {
  it('keeps a field read only within an unexported field', () => {
    const int = { kind: TypeKind.Basic, name: 'int' } as const
    const register = (name: string, ctor: any, fields: any[]) => {
      ctor.__typeInfo = registerStructType(name, new ctor(), [], ctor, fields)
      return ctor.__typeInfo
    }
    class Inner {
      public Exported = 1
    }
    class Middle {
      public inner = new Inner()
    }
    class Outer {
      public u = new Middle()
      public middle = new Middle()
    }
    class Pointed {
      public inner = new Inner()
      public p = new Inner()
    }
    const pkgPath = 'main'
    const inner = register('main.inner', Inner, [
      { name: 'Exported', key: 'Exported', type: int },
    ])
    const anonymous = true
    const middle = register('main.middle', Middle, [
      { name: 'inner', key: 'inner', type: inner, pkgPath, anonymous },
    ])
    register('main.Outer', Outer, [
      { name: 'u', key: 'u', type: middle, pkgPath },
      { name: 'middle', key: 'middle', type: middle, pkgPath, anonymous },
    ])
    const pointer = { kind: TypeKind.Pointer, elemType: inner }
    register('main.Pointed', Pointed, [
      { name: 'inner', key: 'inner', type: pointer, pkgPath, anonymous },
      { name: 'p', key: 'p', type: pointer, pkgPath },
    ])
    const access = (v: any) => [v.CanSet(), v.CanInterface()]
    const denied = [false, false]
    const allowed = [true, true]

    // A field embedded in an unexported field is as read only as that one.
    const outer = New(TypeOf(new Outer())).Elem()
    expect(access(outer.Field(0).Field(0))).toEqual(denied)
    expect(access(outer.Field(0).Field(0).Field(0))).toEqual(denied)
    expect(access(outer.FieldByIndex(arrayToSlice([0, 0, 0])))).toEqual(denied)
    expect(access(outer.Field(1).Field(0).Field(0))).toEqual(allowed)

    // What an embedded pointer points to is as an embedded field.
    const pointed = New(TypeOf(new Pointed())).Elem()
    expect(access(pointed.Field(0))).toEqual(denied)
    expect(access(pointed.Field(0).Elem())).toEqual(denied)
    expect(access(pointed.Field(0).Elem().Field(0))).toEqual(allowed)
    expect(access(pointed.FieldByIndex(arrayToSlice([0, 0])))).toEqual(allowed)
    expect(access(pointed.Field(1).Elem().Field(0))).toEqual(denied)
  })

  it('finds struct fields by name and index', async () => {
    ;(Person as any).__typeInfo = registerStructType(
      'main.Person',
      new Person(),
      [
        {
          name: 'String',
          args: [],
          returns: [{ type: { kind: TypeKind.Basic, name: 'string' } }],
        },
      ],
      Person,
      [
        { name: 'FullName', key: 'Name', type: 'string' },
        {
          name: 'Count',
          key: 'Count',
          type: { kind: TypeKind.Basic, name: 'int' },
        },
      ],
    )

    const person = new Person()
    const typ = TypeOf(person)
    const [field, ok] = typ.FieldByName('FullName')

    expect(ok).toBe(true)
    expect(field.Name).toBe('FullName')
    expect(field.Index).toEqual([0])
    expect(typ.FieldByNameFunc((name) => name === 'Count')[0].Name).toBe(
      'Count',
    )
    expect(typ.AssignableTo(typ)).toBe(true)
    const [method, methodOK] = typ.MethodByName('String')
    expect(methodOK).toBe(true)
    expect(method.Type.NumIn()).toBe(1)
    expect(method.Type.In(0).String()).toBe('main.Person')
    expect(method.Type.NumOut()).toBe(1)
    expect(method.Type.Out(0).String()).toBe('string')
    expect(ValueOf(person).FieldByName('FullName').String()).toBe('Ada')
    expect(
      ValueOf(person)
        .FieldByIndex(arrayToSlice([1]))
        .Int(),
    ).toBe(3n)
    expect(ValueOf(person).FieldByName('Missing').IsValid()).toBe(false)

    const stringMethod = ValueOf(person).MethodByName('String')
    expect(stringMethod.IsValid()).toBe(true)
    expect(stringMethod.Type().NumIn()).toBe(0)
    expect(stringMethod.Type().NumOut()).toBe(1)
    expect(stringMethod.Type().Out(0).String()).toBe('string')
    expect(asArray(await stringMethod.Call(arrayToSlice([])))[0].String()).toBe(
      'Ada',
    )

    const nameField = ValueOf(person).FieldByName('FullName')
    const nameAddress = nameField.UnsafeAddr()
    expect(isOwnedPointerHandle(nameAddress)).toBe(true)
    const namePtr = NewAt(nameField.Type(), nameAddress as any)
    namePtr.Elem().SetString('Grace')
    expect(person.Name).toBe('Grace')
  })
})
