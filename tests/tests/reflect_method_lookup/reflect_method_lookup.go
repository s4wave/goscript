// Reflection lists, finds and calls methods, also promoted ones and those of
// generic types, as Go does.
package main

import (
	"fmt"
	"reflect"
	"sort"
	"strings"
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

type Base struct {
	ID   int `json:"id" db:"x"`
	name string
	Dup  int
}

func (b Base) Get() int               { return b.ID }
func (b *Base) Set(n int)             { b.ID = n }
func (b Base) Over() string           { return "base" }
func (b Base) hidden()                {}
func (b Base) Var(a ...int) int       { return len(a) }
func (b Base) Two(x int) (int, error) { return x + b.ID, nil }

type Other struct {
	Dup   int
	Only  string
	inner int
}

func (Other) Oth() string { return "oth" }
func (*Other) POth()      {}

type lower struct {
	Exp   int
	unexp int
}

func (lower) LowM() string   { return "lowm" }
func (*lower) PLowM() string { return "plowm" }

type Mid struct {
	*Base
	Other
	Extra int
}

func (Mid) Over() string { return "mid" }

type Top struct {
	Mid
	lower
	fmt.Stringer
	Extra  string
	Fn     func(int) int
	hidden int
	Named  Base
	PB     *Base
}
type Deep struct {
	L1
	A int
}
type L1 struct {
	L2
	B int
}
type L2 struct {
	C, A int
	*L3
}
type L3 struct{ D int }
type Amb1 struct{ X, Y int }
type Amb2 struct{ X, Z int }
type Amb struct {
	Amb1
	Amb2
}
type AmbWin struct {
	Amb
	X int
}
type Loop struct {
	*Loop
	V int
}
type MyInt int
type EmbInt struct {
	MyInt
	int
}

func (m MyInt) Inc() MyInt { return m + 1 }

type G[T any] struct {
	Val T
	Base
}

func (g G[T]) GV() T     { return g.Val }
func (g *G[T]) SetV(t T) { g.Val = t }

type EmbG struct {
	G[string]
	N int
}
type pl struct{ *lower }
type Iface interface {
	Get() int
	hid()
}
type IfEmb struct{ Iface }

var V = reflect.ValueOf

func T[A any]() reflect.Type { return reflect.TypeFor[A]() }

func top() *Top {
	return &Top{Mid: Mid{Base: &Base{1, "n", 2}, Other: Other{3, "o", 4}, Extra: 5}, lower: lower{6, 7}, Extra: "e", hidden: 8, Named: Base{9, "m", 10}}
}

func methods(ty reflect.Type) string {
	var r []string
	for i := range ty.NumMethod() {
		m := ty.Method(i)
		r = append(r, fmt.Sprintf("%d:%s:%v:%v:%v", m.Index, m.Name, m.Type, m.PkgPath != "", m.IsExported()))
	}
	return strings.Join(r, " ")
}

func testMethods() {
	ts := []reflect.Type{T[Base](), T[*Base](), T[Mid](), T[*Mid](), T[Top](), T[*Top](), T[lower](), T[*lower](), T[EmbInt](), T[MyInt](), T[*MyInt](), T[G[int]](), T[*G[int]](), T[EmbG](), T[*EmbG](), T[pl](), T[*pl](), T[Iface](), T[IfEmb](), T[*IfEmb](), T[error](), T[fmt.Stringer](), T[*Loop](), T[struct{ Base }](), T[*struct{ Base }](), T[struct{ *Base }](), T[**Base]()}
	for _, ty := range ts {
		if ty != T[EmbInt]() {
			fmt.Println("methods", ty, ty.NumMethod(), methods(ty))
		}
		for _, n := range []string{"Get", "Set", "Over", "hidden", "Oth", "POth", "LowM", "PLowM", "Inc", "GV", "SetV", "hid", "String", "nope"} {
			m, ok := ty.MethodByName(n)
			if ok || n == "nope" {
				fmt.Println("mbn", ty, n, ok, m.Name, m.Type, m.Index, m.Func.IsValid())
			}
		}
	}
	try("method range", func() any { return T[Base]().Method(50) })
	try("method neg", func() any { return T[Base]().Method(-1) })
	try("nil iface meth", func() any { var e error; return V(&e).Elem().Method(0) })
	try("ptr nil meth", func() any { var b *Base; return V(b).MethodByName("Set").IsValid() })
	try("ptr nil num", func() any { var b *Base; return V(b).NumMethod() })
	call := func(v reflect.Value, n string, args ...any) any {
		var in []reflect.Value
		for _, a := range args {
			in = append(in, V(a))
		}
		out := v.MethodByName(n).Call(in)
		var r []string
		for _, o := range out {
			r = append(r, fmt.Sprint(o.Type(), "=", o))
		}
		return strings.Join(r, ",")
	}
	x := top()
	b := &Base{ID: 3}
	try("call get", func() any { return call(V(b), "Get") })
	try("call get val", func() any { return call(V(*b), "Get") })
	try("call set", func() any { call(V(b), "Set", 9); return b.ID })
	try("call set elem", func() any { return V(b).Elem().MethodByName("Set").IsValid() })
	try("call set addr", func() any { call(V(b).Elem().Addr(), "Set", 10); return b.ID })
	try("call var", func() any { return call(V(b), "Var", 1, 2, 3) })
	try("call var0", func() any { return call(V(b), "Var") })
	try("callslice", func() any { return V(b).MethodByName("Var").CallSlice([]reflect.Value{V([]int{1, 2})})[0] })
	try("call two", func() any { return call(V(b), "Two", 5) })
	try("call few", func() any { return call(V(b), "Two") })
	try("call many", func() any { return call(V(b), "Two", 1, 2) })
	try("call bad", func() any { return call(V(b), "Two", "s") })
	try("call promoted", func() any {
		return fmt.Sprint(call(V(x), "Get"), call(V(*x), "Get"), call(V(x), "Over"), call(V(x), "Oth"), call(V(x), "LowM"), call(V(x), "PLowM"))
	})
	try("call hidden", func() any { return V(b).MethodByName("hidden").IsValid() })
	try("call nope", func() any { return V(b).MethodByName("nope").IsValid() })
	try("call myint", func() any { return call(V(MyInt(4)), "Inc") })
	try("call myint ptr", func() any { m := MyInt(4); return call(V(&m), "Inc") })
	try("call gen", func() any { g := &G[string]{Val: "a"}; call(V(g), "SetV", "q"); return call(V(g), "GV") })
	try("call gen emb", func() any {
		g := &EmbG{G: G[string]{Val: "a", Base: Base{ID: 5}}}
		return fmt.Sprint(call(V(g), "GV"), call(V(g), "Get"))
	})
	try("call iface", func() any { var e error = fmt.Errorf("zz"); return call(V(&e).Elem(), "Error") })
	try("iface num", func() any {
		var e error = fmt.Errorf("zz")
		return fmt.Sprint(V(&e).Elem().NumMethod(), V(&e).Elem().Type(), V(&e).Elem().Elem().Type())
	})
	try("func recv", func() any {
		m, _ := T[*Base]().MethodByName("Two")
		o := m.Func.Call([]reflect.Value{V(b), V(4)})
		return fmt.Sprint(o[0], m.Type, m.Func.Type())
	})
	try("func recv val", func() any {
		m, _ := T[Base]().MethodByName("Get")
		return m.Func.Call([]reflect.Value{V(*b)})[0]
	})
	try("method i", func() any { return V(b).Method(0).Type() })
	try("bound copy", func() any { c := Base{ID: 1}; m := V(c).MethodByName("Get"); c.ID = 2; return m.Call(nil)[0] })
	try("bound ptr", func() any { c := &Base{ID: 1}; m := V(c).MethodByName("Get"); c.ID = 2; return m.Call(nil)[0] })
	try("method unexp field", func() any { return V(*x).FieldByName("lower").MethodByName("LowM").Call(nil)[0] })
	try("call nonfunc", func() any { return V(1).Call(nil) })
	try("call nilfunc", func() any { var f func(); return V(f).Call(nil) })
	try("isnil method", func() any { return V(b).MethodByName("Get").IsNil() })
	try("method iface", func() any { return V(b).MethodByName("Get").Interface().(func() int)() })
	try("impl", func() any {
		s := T[interface{ Set(int) }]()
		return fmt.Sprint(T[Base]().Implements(s), T[*Base]().Implements(s), T[Mid]().Implements(s), T[Top]().Implements(s), T[EmbG]().Implements(s), T[*EmbG]().Implements(s), T[struct{ Base }]().Implements(s), T[*struct{ Base }]().Implements(s), T[struct{ *Base }]().Implements(s))
	})
	mm := map[string]bool{}
	for i := range V(x).NumMethod() {
		mm[V(x).Type().Method(i).Name] = true
	}
	var ks []string
	for k := range mm {
		ks = append(ks, k)
	}
	sort.Strings(ks)
	fmt.Println(ks)
}

func main() {
	testMethods()
}
