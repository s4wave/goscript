import { describe, expect, it } from 'vitest'

import {
  fieldRef,
  genericPointerRef,
  indexRef,
  uint,
  unsafePointerRef,
  varRef,
  type VarRef,
} from './index.js'

// The compiler evaluates a pointer that a call returns once, and then reads
// and writes its value, so each kind of pointer supports a compound
// assignment through one reference.
describe('assignment through a returned pointer', () => {
  let calls = 0
  function pointer<T>(ref: VarRef<T> | null): VarRef<T> | null {
    calls++
    return ref
  }

  it('updates a variable, an element and a field with one call each', () => {
    calls = 0
    const variable = varRef(1)
    const operand = pointer(variable)
    operand!.value += 5
    expect(variable.value).toBe(6)

    const values = [1, 2, 3]
    const element = pointer(indexRef(values, 1))
    element!.value *= 21
    expect(values).toEqual([1, 42, 3])

    const point = { X: 7, Y: 8 }
    pointer(fieldRef(point, 'Y'))!.value--
    expect(point).toEqual({ X: 7, Y: 7 })
    expect(calls).toBe(3)
  })

  it('updates the value of a pointer to a type parameter', () => {
    const variable = varRef(250)
    const operand = pointer(variable)
    genericPointerRef(operand).value = uint(
      genericPointerRef<number>(operand).value + 10,
      8,
    )
    expect(variable.value).toBe(4)
  })

  it('updates a float through a converted pointer', () => {
    calls = 0
    const variable = varRef(1.5)
    const operand = pointer(variable)
    unsafePointerRef<number>(operand, 'float32').value =
      unsafePointerRef<number>(operand, 'float32').value * 3
    expect(variable.value).toBe(4.5)
    expect(calls).toBe(1)
  })

  it('throws for a nil pointer after the call', () => {
    calls = 0
    const operand = pointer<number>(null)
    expect(() => {
      operand!.value += 1
    }).toThrow()
    expect(calls).toBe(1)
  })
})
