package main

import (
	"fmt"
	"reflect"
)

type G[T any] struct {
	A T
	B [3]T
	C [2][2]T
	D map[string][2]T
	E [][2]T
	F *[2]T
}
type M[T any] struct{ rows [2][3]T }

func (m *M[T]) set(i, j int, v T) { m.rows[i][j] = v }
func (m *M[T]) row(i int) [3]T    { return m.rows[i] }
func (m *M[T]) slice(i int) []T   { return m.rows[i][:] }
func (m *M[T]) ptr(i, j int) *T   { return &m.rows[i][j] }
func (m M[T]) each(f func(int, T)) {
	for _, r := range m.rows {
		for j, v := range r {
			f(j, v)
		}
	}
}
func arr[T any](a, b T) [2]T          { return [2]T{a, b} }
func zero[T any]() [2]T               { var z [2]T; return z }
func mk[T any]() *[2]T                { return new([2]T) }
func ptr[T any](a *[2]T, v T) [2]T    { a[1] = v; return *a }
func eq[T comparable](a, b [2]T) bool { return a == b }
func sum[T uint8 | int | uint16](a [3]T) (t T) {
	for _, v := range a {
		t += v
	}
	return
}
func pass[T any](a [2]T) (b [2]T)   { b = a; return }
func conv[T any](s []T) [2]T        { return [2]T(s) }
func convp[T any](s []T) *[2]T      { return (*[2]T)(s) }
func slc[T any](a [3]T) []T         { return a[1:] }
func variadic[T any](a ...[2]T) int { return len(a) }

type num interface{ ~uint8 | ~int }

func fill[T num](g *G[T]) {
	for i := range g.B {
		g.B[i] = T(i) + 254
	}
	g.C[1][0] = 7
	g.D = map[string][2]T{"a": {1, 2}}
	g.E = append(g.E, [2]T{3, 4})
	g.F = &[2]T{5, 6}
}
func show[T num](g *G[T]) string {
	return fmt.Sprint(g.A, g.B, g.C, g.D, g.E, *g.F)
}

type B byte

func run[T num](name string, v T) {
	g := &G[T]{A: v, B: [3]T{1, 2, v}}
	fmt.Println(name, g.B, len(g.B))
	fill(g)
	h := *g
	h.B[0] = 9
	h.C[0][0] = 8
	fmt.Println(show(g), show(&h))
	m := &M[T]{}
	m.set(1, 2, v)
	m.set(0, 1, v+1)
	r := m.row(1)
	r[0] = 5
	s := m.slice(0)
	s[0] = 6
	*m.ptr(1, 1) += 250
	*m.ptr(1, 1) += 10
	fmt.Println(m.rows, r, s)
	n := 0
	m.each(func(i int, x T) { n += i * int(x) })
	fmt.Println(n)
	a := arr(v, 1)
	b := a
	b[0]++
	fmt.Println(a, b, zero[T](), *mk[T](), eq(a, b), eq(a, a), pass(b))
	fmt.Println(conv([]T{1, 2, 3}), slc([3]T{1, 2, 3}), variadic(a, b))
	ptr(&a, 7)
	fmt.Println(a)
	p := convp([]T{1, 2, 3})
	p[0] = 9
	fmt.Println(*p, reflect.TypeOf(a), reflect.TypeOf(g.B), reflect.ValueOf(g).Elem().Field(1).Index(1))
}
func main() {
	run[uint8]("u8", 200)
	run[int]("int", 200)
	run[B]("B", 200)
	fmt.Println(sum([3]uint8{200, 50, 10}), sum([3]uint16{1, 2, 3}), arr("a", "b"), zero[string]())
	g := G[uint8]{B: [3]uint8{1, 2, 3}, C: [2][2]uint8{{1}, {2}}}
	k := g
	k.B[1] = 8
	g.B = [3]uint8{4, 5, 6}
	fmt.Println(g.B, k.B, g.C)
	var x [3]byte = g.B
	x[0] = 0
	fmt.Println(x, g.B, string(g.B[:]))
	q := M[byte]{rows: [2][3]byte{{1, 2, 3}}}
	fmt.Println(q.rows, q.row(0), M[string]{rows: [2][3]string{{"a"}}}.rows)
	m := map[[2]uint8]int{arr[uint8](1, 2): 3}
	fmt.Println(m[[2]uint8{1, 2}])
	y := arr[byte](65, 66)
	z := zero[uint8]()
	copy(z[:], y[:])
	fmt.Println(string(y[:]), string(z[:]), y == z, y == [2]byte{65, 66}, arr[B](1, 2) == [2]B{1, 2})
	var i any = arr[uint8](1, 2)
	_, ok := i.([2]uint8)
	fmt.Println(ok, i == any([2]uint8{1, 2}))
}
