// Value.Equal, Value.Comparable and DeepEqual compare values as Go does.
package main

import (
	"bytes"
	"errors"
	"fmt"
	"math"
	"reflect"
	"time"
	"unsafe"
)

func try(name string, f func() any) {
	defer func() {
		if e := recover(); e != nil {
			fmt.Printf("%s PANIC %v\n", name, e)
		}
	}()
	v := f()
	fmt.Printf("%s %v\n", name, v)
}

type P struct{ X, Y int32 }
type Q struct{ X, Y int32 }
type PT struct {
	X int32 `json:"x"`
	Y int32
}
type MyInt int
type MyInt2 int
type MyStr string
type MyBytes []byte
type MyRunes []rune
type MyB byte
type MyBs []MyB
type MyArr [2]int
type MyMap map[string]int
type MyFn func(int) string
type MyCh chan int
type MyPP *P
type MyErr struct{ s string }
type IfA interface{ M() }
type IfB interface {
	M()
	N() int
}
type IfU interface{ m() }
type G[T any] struct{ V T }
type Rec struct {
	N    int
	Next *Rec
}
type Slf []any
type Mp map[string]Mp
type Pr *any
type Unexp struct {
	a int
	b []int
	c map[string]int
	d any
	e *P
	f func()
}
type NC struct{ F func() }
type NCB struct{ _ [0]func() }
type Emb struct {
	P
	*Rec
}

func (MyErr) Error() string    { return "myerr" }
func (MyInt) M()               {}
func (*P) M()                  {}
func (Q) M()                   {}
func (Q) N() int               { return 4 }
func (*Q) O()                  {}
func (Q) m()                   {}
func (m MyStr) String() string { return "S:" + string(m) }
func (G[T]) M()                {}

var V = reflect.ValueOf

func T[A any]() reflect.Type { return reflect.TypeFor[A]() }

func values() []reflect.Value {
	p := &P{1, 2}
	var np *P
	var ns []int
	var nm map[string]int
	var nf func()
	a := []int{1, 2, 3}
	var ei any = 5
	var en any
	var er error = MyErr{"x"}
	return []reflect.Value{
		{}, V(true), V(1), V(int8(1)), V(int64(1)), V(uint8(1)), V(uint64(1)), V(uintptr(1)), V(float32(1.5)), V(1.5), V(2.5), V(-3.7), V(1 + 2i), V(complex64(1 + 2i)), V("ab"), V("é"), V(MyStr("ab")),
		V(MyInt(1)), V(65), V([]byte("ab")), V(MyBytes("ab")), V([]rune("é")), V([]MyB{97}), V(a), V(ns), V([2]int{1, 2}), V(MyArr{1, 2}), V([2]any{1, "a"}), V([2]any{[]int{1}, 1}), V(p), V(*p), V(np), V(nm), V(map[string]int{"a": 1}),
		V(nf), V(func(int) string { return "" }), V(make(chan int)), V(&ei).Elem(), V(&en).Elem(), V(&er).Elem(), V(PT{1, 2}), V(Q{1, 2}), V(struct{ X, Y int32 }{1, 2}), V(G[int]{4}), V(unsafe.Pointer(p)), V(Unexp{a: 1}), V(NC{}), V(MyErr{"x"}), V(time.Duration(5)), V(&a), V(int64(1 << 40)), V(uint64(1<<64 - 1)), V(-1),
	}
}

func testEqual() {
	vs, ws := values(), values()
	for i, v := range vs {
		try(fmt.Sprint("comparable ", i), func() any { return v.Comparable() })
		for j, w := range ws {
			if i != j && (i+j)%3 != 0 {
				continue
			}
			try(fmt.Sprint("eq ", i, " ", j), func() any { return v.Equal(w) })
		}
	}
	for _, i := range []int{29, 36, 49, 44} {
		try(fmt.Sprint("same ", i), func() any { return vs[i].Equal(vs[i]) })
	}
	try("eq iface", func() any { var a, b any = 1, 1; return V(&a).Elem().Equal(V(&b).Elem()) })
	try("eq iface2", func() any { var a, b any = 1, int8(1); return V(&a).Elem().Equal(V(&b).Elem()) })
	try("eq iface val", func() any { var a any = 1; return V(&a).Elem().Equal(V(1)) })
	try("eq blank", func() any { return V(NCB{}).Equal(V(NCB{})) })
	try("eq nested", func() any { return V([2][2]string{{"a"}}).Equal(V([2][2]string{{"a"}})) })
	try("eq zero", func() any { return V(0.0).Equal(V(math.Copysign(0, -1))) })
	try("cmp ptr nc", func() any { return V(&NC{}).Comparable() })
	try("cmp iface nc", func() any { var a any = NC{}; return V(&a).Elem().Comparable() })
	try("cmp unexp", func() any { return V(Unexp{d: []int{1}}).Field(3).Comparable() })
	try("cmp zero", func() any { return reflect.Value{}.Comparable() })
	try("cmp struct any", func() any { return V(struct{ A any }{[]int{}}).Comparable() })
}

func testDeep() {
	c1, c2 := &Rec{N: 1}, &Rec{N: 1}
	c1.Next, c2.Next = c1, c2
	c3 := &Rec{N: 1, Next: &Rec{N: 1}}
	c3.Next.Next = c3
	s1, s2 := Slf{nil}, Slf{nil}
	s1[0], s2[0] = s1, s2
	m1, m2 := Mp{}, Mp{}
	m1["a"], m2["a"] = m1, m2
	var p1, p2 Pr
	var x1, x2 any
	x1, x2 = &x1, &x2
	p1, p2 = &x1, &x2
	nan := math.NaN()
	ns := []float64{nan}
	nm := map[string]float64{"a": nan}
	fn := func() {}
	var np *P
	now := time.Now()
	e1 := errors.New("a")
	cases := []struct {
		n    string
		a, b any
	}{
		{"nil nil", nil, nil}, {"nil 0", nil, 0}, {"int", 1, 1}, {"int type", 1, int64(1)}, {"named", MyInt(1), 1}, {"named2", MyInt(1), MyInt(1)},
		{"nil slice empty", []int(nil), []int{}}, {"nil nil slice", []int(nil), []int(nil)}, {"empty", []int{}, []int{}}, {"nil map empty", map[int]int(nil), map[int]int{}},
		{"nil map", map[int]int(nil), map[int]int(nil)}, {"bytes nil", []byte(nil), []byte{}}, {"bytes", []byte("a"), []byte("a")}, {"bytes ne", []byte("a"), []byte("b")},
		{"named bytes", MyBytes("a"), []byte("a")}, {"slice", []int{1, 2}, []int{1, 2}}, {"slice ne", []int{1, 2}, []int{1, 3}}, {"slice len", []int{1, 2}, []int{1}},
		{"nested", [][]int{{1}, nil}, [][]int{{1}, nil}}, {"nested ne", [][]int{{1}, nil}, [][]int{{1}, {}}},
		{"map", map[string][]int{"a": {1}}, map[string][]int{"a": {1}}}, {"map ne", map[string][]int{"a": {1}}, map[string][]int{"b": {1}}}, {"map nil val", map[string]any{"a": nil}, map[string]any{"b": nil}},
		{"map struct", map[P]int{{1, 2}: 1}, map[P]int{{1, 2}: 1}}, {"map ptr", map[*P]int{{1, 2}: 1}, map[*P]int{{1, 2}: 1}},
		{"cyc", c1, c2}, {"cyc2", c1, c3}, {"cyc slice", s1, s2}, {"cyc map", m1, m2}, {"cyc ptr", p1, p2},
		{"nan", nan, nan}, {"nan slice", []float64{nan}, []float64{nan}}, {"nan same slice", ns, ns}, {"nan sub", ns, ns[:1]}, {"nan map", nm, map[string]float64{"a": nan}}, {"nan same map", nm, nm}, {"nan ptr", &nan, &nan}, {"nan arr", [1]float64{nan}, [1]float64{nan}}, {"nan iface", []any{nan}, []any{nan}}, {"nan struct", struct{ F float64 }{nan}, struct{ F float64 }{nan}},
		{"nan key", map[float64]int{nan: 1}, map[float64]int{nan: 1}},
		{"zero neg", 0.0, math.Copysign(0, -1)},
		{"func", fn, fn}, {"func nil", (func())(nil), (func())(nil)}, {"func struct", NC{fn}, NC{fn}}, {"func struct nil", NC{}, NC{}}, {"func ptr", &NC{fn}, &NC{fn}}, {"func slice", []func(){fn}, []func(){fn}},
		{"ptr", &P{1, 2}, &P{1, 2}}, {"ptr ne", &P{1, 2}, &P{1, 3}}, {"ptr nil", np, np}, {"ptr nil ne", np, &P{}}, {"ptr nilnil", np, nil}, {"ptr type", (*P)(nil), (*Q)(nil)},
		{"struct", P{1, 2}, P{1, 2}}, {"struct type", P{1, 2}, Q{1, 2}}, {"struct anon", P{1, 2}, struct{ X, Y int32 }{1, 2}}, {"ptr vs val", &P{1, 2}, P{1, 2}},
		{"unexp", Unexp{a: 1, b: []int{1}, c: map[string]int{"a": 1}, d: []int{1}, e: &P{1, 2}}, Unexp{a: 1, b: []int{1}, c: map[string]int{"a": 1}, d: []int{1}, e: &P{1, 2}}},
		{"unexp nil", Unexp{b: nil}, Unexp{b: []int{}}}, {"unexp a", Unexp{a: 1}, Unexp{a: 2}}, {"unexp d", Unexp{d: 1}, Unexp{d: int8(1)}}, {"unexp f", Unexp{f: fn}, Unexp{f: fn}},
		{"iface", []any{1, "a", nil}, []any{1, "a", nil}}, {"iface ne", []any{1}, []any{int8(1)}}, {"iface nil", []any{nil}, []any{0}}, {"iface typed nil", []any{np}, []any{nil}},
		{"arr", [2]int{1, 2}, [2]int{1, 2}}, {"arr len", [2]int{1, 2}, [3]int{1, 2}}, {"arr slice", [2]int{1, 2}, []int{1, 2}}, {"arr named", MyArr{1, 2}, [2]int{1, 2}},
		{"str", "a", MyStr("a")}, {"err", errors.New("a"), errors.New("a")}, {"err same", e1, e1}, {"err ne", e1, errors.New("b")}, {"errf", fmt.Errorf("x %w", e1), fmt.Errorf("x %w", e1)},
		{"gen", G[int]{1}, G[int]{1}}, {"gen type", G[int]{1}, G[MyInt]{1}}, {"time", now, now}, {"time ne", now, now.Add(1)}, {"complex", 1 + 2i, 1 + 2i}, {"buf", bytes.NewBufferString("a"), bytes.NewBufferString("a")},
		{"emb", Emb{P{1, 2}, c1}, Emb{P{1, 2}, c2}}, {"uint64", uint64(1), uint64(1)}, {"chan", make(chan int), make(chan int)}, {"typ", T[int](), T[int]()}, {"typ ne", T[int](), T[int8]()},
		{"val", V(1), V(1)}, {"strs", []string{"a"}, []string{"a"}}, {"ptrptr", &np, &np}, {"slice alias", []int{1, 2, 3}[:2], []int{1, 2}}, {"dyn", reflect.New(T[P]()).Interface(), &P{}},
	}
	for _, c := range cases {
		try("deep "+c.n, func() any { return fmt.Sprint(reflect.DeepEqual(c.a, c.b), reflect.DeepEqual(c.b, c.a)) })
	}
}

func main() {
	testEqual()
	testDeep()
}
