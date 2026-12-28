// Operators, conversions and constants of a type parameter compute in the type
// argument, also for float32 and complex types, whose results round and whose
// values are not JavaScript numbers.
package main

import (
	"fmt"
)

type Cx interface{ ~complex64 | ~complex128 }
type Num interface {
	~int | ~float64 | ~float32 | ~complex64 | ~complex128
}
type Flt interface{ ~float32 | ~float64 }
type C complex128
type C6 complex64

func arith[T Cx](a, b T) []T {
	r := []T{a + b, a - b, a * b, a / b, -a, +a}
	c := a
	c += b
	c *= b
	c -= a
	c /= b
	c++
	c--
	r = append(r, c)
	r[0] += 1
	r[1] *= 2i
	return r
}
func num[T Num](a, b T) []T {
	c := a
	c += b
	c *= b
	c -= a
	c++
	return []T{a + b, a - b, a * b, a / b, -a, c, a + 1, 2 * b}
}
func fl[T Flt](a, b T) []T {
	c := a
	c += b
	c *= b
	c /= 3
	c -= a
	c++
	return []T{a + b, a - b, a * b, a / b, -a, c, a + 1, 2 * b, a * 0.1}
}
func eq[T Cx](a, b T) (bool, bool, bool) { return a == b, a != b, a == 1 }
func zero[T Cx]() T                      { var z T; return z }
func conv[T Cx](x complex128) T          { return T(x) }
func back[T Cx](x T) complex128          { return complex128(x) }
func lit[T Cx]() T                       { return 1 + 2i }

type Pt[T Cx] struct {
	A, B T
}

func (p Pt[T]) Sum() T        { return p.A + p.B }
func (p *Pt[T]) Mul(x T)      { p.A *= x; p.B = p.B * x }
func (p Pt[T]) Dot(q Pt[T]) T { return p.A*q.A + p.B*q.B }

func sum[S ~[]E, E Num](s S) E {
	var t E
	for i := range s {
		t += s[i]
	}
	return t
}
func mp[K comparable, V Num](m map[K]V, k K, v V) V { m[k] += v; m[k] *= v; return m[k] }

func testGen() {
	fmt.Println(arith(1+2i, 3-1i), arith(complex64(0.1+2i), 3-1i), arith(C(1i), 2), arith(C6(0.1), 2))
	fmt.Println(num(1+2i, 3-1i), num(complex64(0.1+2i), 3-1i), num(C(1i), 2), num(C6(0.1), 2), num(7, 2), num(1.5, 0.1), num(float32(1.5), 0.1))
	fmt.Println(fl(1.1, 0.3), fl(float32(1.1), 0.3))
	fmt.Println(eq(1i, 1i))
	a, b, c := eq(complex64(1), 1)
	fmt.Println(a, b, c, zero[complex64](), zero[C]())
	fmt.Println(conv[complex64](0.1+1i), conv[C6](0.1), conv[complex128](0.1), back(C6(0.1)), lit[complex64](), lit[C]())
	p := Pt[complex64]{0.1, 2i}
	p.Mul(0.1 + 1i)
	fmt.Println(p, p.Sum(), p.Dot(Pt[complex64]{1i, 2}))
	q := Pt[C]{1, 2i}
	q.Mul(2)
	fmt.Println(q, q.Sum(), q.Dot(q), q == Pt[C]{2, 4i})
	fmt.Println(sum([]complex128{1, 2i}), sum([]complex64{0.1, 0.2i}), sum([]int{1, 2}), sum([]float32{0.1, 0.2}), sum[[]C](nil))
	fmt.Println(mp(map[string]complex128{}, "a", 2i), mp(map[complex64]complex64{1: 2}, 1, 0.1), mp(map[int]int{}, 1, 3))
	fmt.Printf("%T %T %v\n", conv[C6](1), any(lit[C]()), any(lit[C]()) == any(C(1+2i)))
}

type Int interface {
	~int32 | ~int64 | ~uint64 | ~int | ~uint8 | ~uintptr
}

func one[T Int]() T        { return 1 }
func two2[T Int]() []T     { return []T{1, 2} }
func cv[T Int](x int) T    { return T(x) }
func half[T Flt]() T       { return 0.1 }
func mapk[T Int]() map[T]T { return map[T]T{1: 2} }
func vr[T Num]() (T, any) {
	var x T = 3
	var a any = T(4)
	x = 5
	p := &x
	*p = 6
	return x, a
}
func cmp1[T Flt](a T) (bool, bool, bool) { return a == 0.1, a < 0.1, a >= 0.1 }
func sw[T Num](a T) string {
	switch a {
	case 1:
		return "one"
	case 2:
		return "two"
	}
	return "other"
}
func args[T Num](xs ...T) int { return len(xs) }

func testConst() {
	fmt.Println(one[int64](), one[uint64]() == uint64(1), any(one[int64]()) == any(int64(1)), two2[int64](), any(two2[uint64]()[0]) == any(uint64(1)))
	fmt.Println(cv[uintptr](3)+uintptr(4), cv[int64](-1), cv[uint64](-1), cv[uintptr](-1), any(cv[uintptr](3)) == any(uintptr(3)))
	fmt.Println(half[float32]() == 0.1, half[float64]() == 0.1, float64(half[float32]()), any(half[float32]()) == any(float32(0.1)))
	fmt.Println(mapk[int64](), mapk[int64]()[1], mapk[uint64]()[uint64(1)])
	fmt.Println(vr[int]())
	fmt.Println(vr[complex64]())
	fmt.Println(vr[C]())
	fmt.Println(cmp1(float32(0.1)))
	fmt.Println(cmp1(0.1))
	fmt.Println(sw(1), sw(2.0), sw(1i), sw(complex64(1)), sw(C(2)))
	fmt.Println(args[complex64](1, 2), args(1, 2, 3))
	fmt.Println(max(half[float32](), 0.1), min(half[float32](), 0.2))
}

func main() {
	testGen()
	testConst()
}
