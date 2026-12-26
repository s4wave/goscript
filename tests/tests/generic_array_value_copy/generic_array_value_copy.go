package main

// S is copied by value, as is an array.
type S struct{ N int }
type Box[T any] struct{ A [2]T }
type Deep[T any] struct{ A [1][2]T }
type Arr[T any] [2]T
type BoxArr[T any] struct{ A Arr[T] }

func (a Arr[T]) set(f func(*T)) {
	b := a
	f(&b[0])
	a = b
}

// fill copies arrays of T each way that Go copies an array, changes the copy
// through f and prints both, so that an element the two share shows.
func fill[T any](v, w T, f func(*T), get func(T) int) {
	var a [2]T
	println("zero", get(a[0]), get(a[1]))
	a[0], a[1] = v, w
	b := a
	f(&b[0])
	println("var", get(a[0]), get(b[0]))
	c := [2]T{v, w}
	d := c
	f(&d[0])
	println("lit", get(c[0]), get(d[0]), get(v))
	var e [2]T
	pe := &e[0]
	e = c
	f(&e[0])
	println("assign", get(c[0]), get(e[0]), get(*pe))
	k := [3]T{1: v}
	k2 := k
	f(&k2[1])
	f(&k2[0])
	println("keyed", get(k[0]), get(k[1]), get(k2[0]), get(k2[1]))
	func(g [2]T) { f(&g[0]) }(c)
	println("arg", get(c[0]))
	x := Box[T]{A: c}
	y := x
	f(&y.A[0])
	println("box", get(c[0]), get(x.A[0]), get(y.A[0]))
	var z Box[T]
	z.A[0] = v
	z2 := z
	f(&z2.A[0])
	println("zero box", get(z.A[0]), get(z.A[1]), get(z2.A[0]))
	pz := &z.A[1]
	z = x
	println("assign box", get(*pz))
	f(&z.A[1])
	println("assign box", get(x.A[1]), get(*pz))
	q := Box[T]{}
	q2 := q
	f(&q2.A[0])
	println("empty box", get(q.A[0]), get(q2.A[0]))
	var dd Deep[T]
	dd.A[0][0] = v
	dd2 := dd
	f(&dd2.A[0][0])
	println("deep", get(dd.A[0][0]), get(dd2.A[0][0]))
	n := Arr[T]{v, w}
	n.set(f)
	n2 := n
	f(&n2[1])
	println("named", get(n[0]), get(n[1]))
	na := [1]Arr[T]{n}
	na2 := na
	f(&na2[0][0])
	println("nested named", get(na[0][0]), get(na2[0][0]))
	var ba BoxArr[T]
	ba.A[0] = v
	ba2 := ba
	f(&ba2.A[0])
	println("box named", get(ba.A[0]), get(ba.A[1]), get(ba2.A[0]))
	m := [1][2]T{c}
	o := m
	f(&o[0][0])
	println("nested", get(m[0][0]), get(o[0][0]), get(c[0]))
	var i any = c
	f(&c[0])
	println("any", get(i.([2]T)[0]), get(c[0]))
	s := [][2]T{c}
	for _, r := range s {
		f(&r[1])
	}
	println("range", get(s[0][1]))
}

func main() {
	fill(S{1}, S{2}, func(p *S) { p.N = 9 }, func(s S) int { return s.N })
	fill([1]int{1}, [1]int{2}, func(p *[1]int) { p[0] = 9 }, func(a [1]int) int { return a[0] })
	fill([1]S{{1}}, [1]S{{2}}, func(p *[1]S) { p[0].N = 9 }, func(a [1]S) int { return a[0].N })
	fill(1, 2, func(p *int) { *p = 9 }, func(a int) int { return a })
	fill[any](1, 2, func(p *any) { *p = S{9} }, func(a any) int {
		switch a := a.(type) {
		case int:
			return a
		case S:
			return a.N
		}
		return -1
	})
	n := Arr[S]{{1}, {2}}
	n2 := n
	n2[0].N = 9
	println("Arr[S]", n[0].N, n2[0].N)
	x := Box[S]{A: [2]S{{1}, {2}}}
	y := x
	y.A[0].N = 9
	var z Box[S]
	z.A[0].N = 3
	z2 := z
	z2.A[0].N = 4
	println("Box[S]", x.A[0].N, y.A[0].N, z.A[0].N, z2.A[0].N)
	naS := [1]Arr[S]{n}
	naS2 := naS
	naS2[0][0].N = 9
	println("[1]Arr[S]", naS[0][0].N, naS2[0][0].N)
	var baS BoxArr[S]
	baS.A[0].N = 5
	baS2 := baS
	baS2.A[0].N = 6
	println("BoxArr[S]", baS.A[0].N, baS.A[1].N, baS2.A[0].N)
}
