// lessFloat64 implements Go's sort order, where NaN compares before non-NaN.
export function lessFloat64(left: number, right: number): boolean {
  return left < right || (Number.isNaN(left) && !Number.isNaN(right))
}
