package main

import (
	"math"
	"reflect"
)

type Inner struct {
	Name string
	N    int
}

type Outer struct {
	P    *Inner
	IP   *int
	SP   *string
	PS   []*Inner
	PM   map[string]*Inner
	In   Inner
	Ptrs []*int
}

func main() {
	// reflect.New of a struct versus &T{}.
	n := reflect.New(reflect.TypeOf(Inner{}))
	n.Elem().Field(0).SetString("a")
	println("new struct:", reflect.DeepEqual(n.Interface(), &Inner{Name: "a"}))

	// reflect.New of a struct versus the address of a variable.
	v := mk("a")
	println("new struct var:", reflect.DeepEqual(n.Interface(), &v), reflect.DeepEqual(&v, n.Interface()))
	set := reflect.New(reflect.TypeOf(Inner{}))
	set.Elem().Set(reflect.ValueOf(v))
	println("set struct var:", reflect.DeepEqual(set.Interface(), &v))
	println("var ptr elems:", reflect.DeepEqual([]*Inner{&v}, []*Inner{n.Interface().(*Inner)}), reflect.DeepEqual(map[int]*Inner{1: set.Interface().(*Inner)}, map[int]*Inner{1: &v}))

	// reflect.New of an int versus a pointer to an int variable.
	ni := reflect.New(reflect.TypeOf(0))
	ni.Elem().SetInt(3)
	three := 3
	println("new int:", reflect.DeepEqual(ni.Interface(), &three))

	// Set pointer fields through reflect.
	var o Outer
	ov := reflect.ValueOf(&o).Elem()
	p := reflect.New(reflect.TypeOf(Inner{}))
	p.Elem().Field(0).SetString("b")
	ov.Field(0).Set(p)
	ip := reflect.New(reflect.TypeOf(0))
	ip.Elem().SetInt(5)
	ov.Field(1).Set(ip)
	sp := reflect.New(reflect.TypeOf(""))
	sp.Elem().SetString("s")
	ov.Field(2).Set(sp)
	five := 5
	s := "s"
	want := Outer{P: &Inner{Name: "b"}, IP: &five, SP: &s}
	println("fields:", reflect.DeepEqual(o, want), reflect.DeepEqual(&o, &want))

	// Addr of a struct field, of a slice element.
	ov.Field(5).Field(0).SetString("in")
	println("addr field:", reflect.DeepEqual(ov.Field(5).Addr().Interface(), &Inner{Name: "in"}))

	// Slices and maps of pointers made by reflect.
	sl := reflect.MakeSlice(reflect.TypeOf([]*Inner{}), 1, 1)
	sl.Index(0).Set(reflect.New(reflect.TypeOf(Inner{})))
	sl.Index(0).Elem().Field(1).SetInt(7)
	ov.Field(3).Set(sl)
	println("slice:", reflect.DeepEqual(o.PS, []*Inner{{N: 7}}))
	mp := reflect.MakeMap(reflect.TypeOf(map[string]*Inner{}))
	mp.SetMapIndex(reflect.ValueOf("k"), reflect.New(reflect.TypeOf(Inner{})))
	ov.Field(4).Set(mp)
	println("map:", reflect.DeepEqual(o.PM, map[string]*Inner{"k": {}}))
	ips := reflect.MakeSlice(reflect.TypeOf([]*int{}), 1, 1)
	ips.Index(0).Set(reflect.New(reflect.TypeOf(0)))
	ov.Field(6).Set(ips)
	zero := 0
	println("int ptrs:", reflect.DeepEqual(o.Ptrs, []*int{&zero}))

	// Unequal pointees are still unequal.
	println("differ:", reflect.DeepEqual(n.Interface(), &Inner{Name: "z"}), reflect.DeepEqual(ni.Interface(), &five))
	println("pointer vs value:", reflect.DeepEqual(&v, v), reflect.DeepEqual(v, &v), reflect.DeepEqual(n.Interface(), v), reflect.DeepEqual(v, n.Interface()))
	type Holder struct{ A, B any }
	println("in interfaces:", reflect.DeepEqual(Holder{&v, v}, Holder{n.Interface(), v}), reflect.DeepEqual(Holder{&v, v}, Holder{v, &v}))
	// Values of the same type made by reflect and by the program are equal.
	m := reflect.MakeMap(reflect.TypeOf(map[string]any{}))
	m.SetMapIndex(reflect.ValueOf("A"), reflect.ValueOf(1))
	println("reflect map:", reflect.DeepEqual([]any{map[string]any{"A": 1}}, []any{m.Interface()}))
	var nilp *int
	println("nil:", reflect.DeepEqual(nilp, ni.Interface()))
	selfUnequal()
	compositeValues()
	cycles()
	channels()
	nils()
}

type (
	ratio  float64
	action func()
)

// selfUnequal compares values that hold a NaN or a function with themselves.
// Only a pointer, slice or map to them equals itself.
func selfUnequal() {
	nan := math.NaN()
	var a, b any = nan, ratio(nan)
	println("nan:", reflect.DeepEqual(a, a), reflect.DeepEqual(b, b))
	var s, m any = []float64{nan}, map[string]float64{"a": nan}
	println("nan inside:", reflect.DeepEqual(s, s), reflect.DeepEqual(m, m), reflect.DeepEqual(&nan, &nan))
	var f, g any = action(nil), action(func() {})
	println("functions:", reflect.DeepEqual(f, f), reflect.DeepEqual(g, g))
	type box struct{ V any }
	println("in structs:", reflect.DeepEqual(&box{a}, &box{a}), reflect.DeepEqual(box{1}, box{1}))
}

// mk returns an Inner with the given name.
func mk(name string) Inner {
	return Inner{Name: name}
}

type (
	number struct{ X float64 }
	hook   struct{ F func() }
	vec    [1]float64
	other  struct{ X float64 }
	nested struct {
		A [2]number
		P *number
		S []float64
		M map[string]float64
		I any
	}
)

func (vec) M() {}

// compositeValues compares complex numbers, structs and arrays with themselves,
// which are equal only if each part is.
func compositeValues() {
	self := func(v any) bool { return reflect.DeepEqual(v, v) }
	nan := math.NaN()
	fn := func() {}
	println("complex:", self(complex(nan, 0)), self(complex(0, nan)), self(complex64(complex(nan, 0))), self(complex(1, 2)))
	println("struct:", self(number{nan}), self(struct{ X float64 }{nan}), self(number{1}), self(struct{ X float64 }{1}))
	println("struct of function:", self(hook{fn}), self(hook{}), self(&hook{fn}))
	println("array:", self([1]float64{nan}), self(vec{nan}), self([1]float32{float32(nan)}), self([1]any{nan}), self([1]float64{1}), self(vec{1}))
	println("array of function:", self([1]func(){fn}), self([1]func(){}))
	println("array of parts:", self([1]number{{nan}}), self([1][1]float64{{nan}}), self([1]complex128{complex(nan, 0)}))

	// A reference to such a value is equal to itself.
	println("references:", self(&number{nan}), self(&[1]float64{nan}), self([1]*number{{nan}}), self([]number{{nan}}), self(map[string]number{"a": {nan}}), self([]func(){fn}))

	// The parts of a struct are compared by their static types, so a pointer to
	// a struct variable is not taken for the struct.
	v := number{nan}
	n := nested{P: &v, S: []float64{nan}, M: map[string]float64{"a": nan}, I: &v}
	m := n
	println("nested:", self(n), reflect.DeepEqual(n, m), reflect.DeepEqual(&n, &m))
	m.A[1] = v
	println("nested array:", self(m), self(&m))
	m = n
	m.I = v
	println("nested interface:", self(m))

	// Slices of the same storage are equal, and types are compared.
	s := []float64{nan, 1}
	println("slices:", reflect.DeepEqual(s, s[:]), reflect.DeepEqual(s[:1], s), reflect.DeepEqual(s, []float64{nan, 1}))
	println("types:", reflect.DeepEqual(number{1}, other{1}), reflect.DeepEqual([1]float64{1}, vec{1}), reflect.DeepEqual(any(&v), any(v)))
}

type (
	node struct {
		V    int
		Next *node
		Any  any
	}
	table map[string]any
	pipes struct {
		C chan int
		R <-chan int
	}
	point struct{ X int }
	link  struct {
		P *point
		V point
	}
)

// ring returns a cycle of a node for each value.
func ring(values ...int) *node {
	first := &node{V: values[0]}
	last := first
	for _, v := range values[1:] {
		last.Next = &node{V: v}
		last = last.Next
	}
	last.Next = first
	return first
}

// cycles compares distinct values that refer to themselves.
func cycles() {
	println("pointer cycles:", reflect.DeepEqual(ring(1), ring(1)), reflect.DeepEqual(ring(1), ring(2)), reflect.DeepEqual(ring(1, 1), ring(1, 1, 1)), reflect.DeepEqual(ring(1, 2), ring(1, 2, 3)), reflect.DeepEqual(*ring(1, 2), *ring(1, 2)))
	a, b := &node{}, &node{}
	a.Any, b.Any = a, b
	println("interface cycles:", reflect.DeepEqual(a, b))
	a.Any, b.Any = &a.Any, &b.Any
	println("variable cycles:", reflect.DeepEqual(a, b))

	s, t := make([]any, 2), make([]any, 2)
	s[0], t[0] = s, t
	println("slice cycles:", reflect.DeepEqual(s, t))
	t[1] = 1
	println("unequal slice cycles:", reflect.DeepEqual(s, t))
	s[0], t[0] = s[:1], t[:1]
	println("slice window cycles:", reflect.DeepEqual(s[:1], t[:1]), reflect.DeepEqual(s, t))

	m, n := map[string]any{}, map[string]any{}
	m["a"], n["a"] = m, n
	println("map cycles:", reflect.DeepEqual(m, n))
	m["b"], n["b"] = 1, 2
	println("unequal map cycles:", reflect.DeepEqual(m, n))
	o, p := table{}, table{}
	o["a"], p["a"] = []any{o}, []any{p}
	println("mixed cycles:", reflect.DeepEqual(o, p))

	// A struct is compared although a pointer to it was compared before.
	x, y := &link{V: point{1}}, &link{V: point{2}}
	x.P, y.P = &x.V, &y.V
	println("pointer to own field:", reflect.DeepEqual(x, y))
	y.V.X = 1
	println("equal pointer to own field:", reflect.DeepEqual(x, y))
	v, w := &point{1}, &point{1}
	println("repeated pair:", reflect.DeepEqual([]any{v, *v, []point{*v}}, []any{w, *w, []point{{2}}}), reflect.DeepEqual([]any{v, v}, []any{w, *w}))
}

// channels compares channels, which are equal only to themselves.
func channels() {
	c, d := make(chan int), make(chan int)
	println("channels:", reflect.DeepEqual(c, d), reflect.DeepEqual(c, c), reflect.DeepEqual(make(chan int, 1), make(chan int, 2)))
	println("one way channels:", reflect.DeepEqual((<-chan int)(c), (<-chan int)(d)), reflect.DeepEqual((<-chan int)(c), (<-chan int)(c)), reflect.DeepEqual(c, (<-chan int)(c)))
	println("channel fields:", reflect.DeepEqual(pipes{c, c}, pipes{d, c}), reflect.DeepEqual(pipes{c, c}, pipes{c, d}), reflect.DeepEqual(pipes{c, c}, pipes{c, c}), reflect.DeepEqual(pipes{C: c}, pipes{}))
	println("channel elements:", reflect.DeepEqual([]chan int{c}, []chan int{d}), reflect.DeepEqual([]chan int{c}, []chan int{c}), reflect.DeepEqual([]any{c}, []any{d}), reflect.DeepEqual([]any{c}, []any{c}))
	println("channel pointers:", reflect.DeepEqual(&c, &d), reflect.DeepEqual(&c, &c))
}

// nils compares the nil values of the compiler with those of reflect.
func nils() {
	for _, v := range []any{(*point)(nil), (*int)(nil), []int(nil), map[string]any(nil), (chan int)(nil), (<-chan int)(nil), (func(any) error)(nil), action(nil), table(nil)} {
		zero := reflect.Zero(reflect.TypeOf(v)).Interface()
		println("nil:", reflect.TypeOf(v).String(), reflect.DeepEqual(v, zero), reflect.DeepEqual(zero, v), reflect.DeepEqual(zero, zero), reflect.DeepEqual([]any{v}, []any{zero}), reflect.DeepEqual(zero, nil))
	}
	println("nil and empty:", reflect.DeepEqual(reflect.Zero(reflect.TypeOf([]int{})).Interface(), []int{}), reflect.DeepEqual(reflect.Zero(reflect.TypeOf(&point{})).Interface(), &point{}))
	println("nil types:", reflect.DeepEqual(reflect.Zero(reflect.TypeOf(&point{})).Interface(), (*int)(nil)))
}
