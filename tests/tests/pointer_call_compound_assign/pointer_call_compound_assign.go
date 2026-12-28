package main

import "unsafe"

// Pins assignments through a pointer that an expression returns, such as
// *ptr(&v) += 5: the expression is evaluated exactly once, before the right
// operand, for every compound operator and for ++ and --.
var calls int

type celsius int

type point struct {
	X, Y int
}

type node struct {
	next *node
	hits *int
	pt   point
}

func (n *node) counter() *int {
	calls++
	return n.hits
}

func (p *point) self(dx int) *point {
	calls++
	p.X += dx
	return p
}

type source interface {
	pointer(i int) *int
}

type store struct {
	values []int
}

func (s *store) pointer(i int) *int {
	calls++
	return &s.values[i]
}

// waiter returns a pointer that it receives from a channel, so it may block.
type waiter struct {
	ch chan *int
}

func (w *waiter) pointer(i int) *int {
	calls++
	return <-w.ch
}

func ptr(p *int) *int {
	calls++
	return p
}

func ptrNone() *int {
	calls++
	return &global
}

func ptrTwo(p, q *int, first bool) *int {
	calls++
	if first {
		return p
	}
	return q
}

func same[T any](p *T) *T {
	calls++
	return p
}

func addTo[T int | int64 | uint8](p *T, v T) {
	*same(p) += v
	*same(p)++
	*same(p) *= 2
}

func value(n int) int {
	println("value", n, "after", calls, "calls")
	return n
}

var global = 10

// ints covers every compound operator on an int.
func ints() {
	v := 1
	*ptr(&v) += 5
	println("+=", v)
	*ptr(&v) -= 2
	println("-=", v)
	*ptr(&v) *= 21
	println("*=", v)
	*ptr(&v) /= 4
	println("/=", v)
	*ptr(&v) %= 13
	println("%=", v)
	*ptr(&v) <<= 5
	println("<<=", v)
	*ptr(&v) >>= 2
	println(">>=", v)
	*ptr(&v) |= 3
	println("|=", v)
	*ptr(&v) &= 0x5a
	println("&=", v)
	*ptr(&v) ^= 0xff
	println("^=", v)
	*ptr(&v) &^= 0xf0
	println("&^=", v)
	*ptr(&v)++
	println("++", v)
	*ptr(&v)--
	println("--", v)
	(*ptr(&v))++
	*(ptr(&v)) += 2
	println("parens", v)
	*ptr(&v) = 40
	println("=", v)
	println("calls", calls)
}

// kinds covers the other kinds of values.
func kinds() {
	var u8 uint8 = 250
	*same(&u8) += 10
	*same(&u8)--
	*same(&u8) <<= 6
	println("uint8", u8)
	var i16 int16 = 32767
	*same(&i16)++
	println("int16", i16)
	var u32 uint32 = 1 << 31
	*same(&u32) *= 3
	*same(&u32) >>= 4
	println("uint32", u32)
	var i64 int64 = 1 << 62
	*same(&i64) += 1 << 61
	*same(&i64)++
	*same(&i64) |= 8
	println("int64", i64)
	var u64 uint64
	*same(&u64)--
	*same(&u64) ^= 0xff
	println("uint64", u64)
	var f float64 = 1.5
	*same(&f) += 1.25
	*same(&f)++
	println("float64", int(f*100))
	var f32 float32 = 1.5
	*same(&f32) *= 3
	println("float32", int(f32*100))
	c := complex(1, 2)
	*same(&c) *= c
	*same(&c)++
	println("complex", int(real(c)), int(imag(c)))
	s := "go"
	*same(&s) += "script"
	println("string", s)
	var t celsius = 20
	*same(&t) -= 25
	println("named", int(t))
	array := [3]int{1, 2, 3}
	*same(&array) = [3]int{4, 5, 6}
	(*same(&array))[1] += 10
	println("array", array[0], array[1], array[2])
	pt := point{1, 2}
	*same(&pt) = point{3, 4}
	(*same(&pt)).Y *= 5
	println("struct", pt.X, pt.Y)
	values := []int{1}
	*same(&values) = append(*same(&values), 7)
	(*same(&values))[1]++
	println("slice", len(values), values[1])
	m := map[string]int{"a": 1}
	(*same(&m))["a"] += 4
	println("map", m["a"])
	println("calls", calls)
}

// sources covers the other expressions that return a pointer.
func sources() {
	a, b := 1, 2
	*ptrNone() += 5
	*ptrTwo(&a, &b, false) *= 8
	println("arguments", global, a, b)
	n := &node{hits: &a, pt: point{1, 1}}
	n.next = n
	*n.counter() += 6
	*n.next.next.counter()++
	println("method", a)
	*ptr(&n.pt.Y) += 3
	*ptr(&n.pt.self(1).X) -= 9
	println("field", n.pt.X, n.pt.Y)
	st := &store{values: []int{1, 2, 3}}
	var src source = st
	*src.pointer(1) += 40
	*src.pointer(2)--
	println("interface", st.values[0], st.values[1], st.values[2])
	fn := func(i int) *int { calls++; return &st.values[i] }
	*fn(0) += 100
	*func(p *int) *int { calls++; return p }(&b) -= 1
	println("function value", st.values[0], b)
	pointers := []*int{&a, &b}
	*pointers[*ptr(&b)-15] += 1000
	println("element", a, b)
	pp := &pointers[1]
	**same(pp) += 7
	println("pointer to pointer", b)
	ch := make(chan *int, 3)
	ch <- &a
	ch <- &b
	ch <- &b
	*<-ch += 1
	src = &waiter{ch: ch}
	*src.pointer(0) += 2
	*src.pointer(0)++
	println("blocking", a, b, len(ch))
	*ptr(ptr(ptr(&a))) -= 1
	println("nested", a)
	*ptr(&a) += *ptr(&b) * value(2)
	println("order", a)
	for i := 0; i < 3; *ptr(&i) += 1 {
		*ptr(&a) = i
	}
	println("for post", a)
	println("calls", calls)
}

func half() *float32 {
	calls++
	return &fraction
}

var fraction float32 = 0.5

// conversions covers a converted pointer, whose operand is evaluated once.
func conversions() {
	v := 1
	*(*celsius)(ptr(&v)) += 4
	*(*celsius)(ptr(&v))++
	println("converted", v)
	*(*float32)(unsafe.Pointer(half())) *= 3
	*(*float32)(unsafe.Pointer(half()))--
	println("unsafe float", int(fraction*100))
	println("calls", calls)
}

func main() {
	ints()
	calls = 0
	conversions()
	calls = 0
	kinds()
	calls = 0
	sources()
	calls = 0
	i, w, u := 1, int64(1), uint8(127)
	addTo(&i, 2)
	addTo(&w, 3)
	addTo(&u, 4)
	println("generic", i, w, u, calls)

	// A nil pointer panics after the call.
	defer func() {
		println("recovered", recover() != nil, calls)
	}()
	*ptr(nil) += 1
}
