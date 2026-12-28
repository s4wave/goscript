// Reflection finds fields by index and name, also promoted ones, as Go does, and
// reads and sets them.
package main

import (
	"fmt"
	"reflect"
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
func sf(f reflect.StructField) string {
	return fmt.Sprintf("%s pkg=%v %v tag=%q off=%d idx=%v anon=%v exp=%v", f.Name, f.PkgPath != "", f.Type, f.Tag, f.Offset, f.Index, f.Anonymous, f.IsExported())
}

func testFields() {
	ts := []reflect.Type{T[Base](), T[Mid](), T[Top](), T[Deep](), T[Amb](), T[AmbWin](), T[Loop](), T[EmbInt](), T[G[int]](), T[EmbG](), T[pl](), T[IfEmb](), T[struct {
		Base
		X int `a:"b"`
		y int
	}]()}
	names := []string{"ID", "name", "Dup", "Only", "inner", "Exp", "unexp", "Extra", "Mid", "Base", "Other", "lower", "Stringer", "A", "B", "C", "D", "L3", "X", "Y", "Z", "V", "Loop", "MyInt", "int", "Buffer", "Val", "G", "N", "Iface", "Mutex", "y", "", "nope", "_"}
	for _, ty := range ts {
		for i := range ty.NumField() {
			fmt.Println("field", ty, i, sf(ty.Field(i)))
		}
		for _, n := range names {
			f, ok := ty.FieldByName(n)
			if ok || n == "nope" {
				fmt.Println("byname", ty, n, ok, sf0(f, ok))
			}
		}
		for _, f := range reflect.VisibleFields(ty) {
			fmt.Println("vis", ty, sf(f))
		}
		try("bynamefunc "+ty.String(), func() any {
			f, ok := ty.FieldByNameFunc(func(s string) bool { return strings.EqualFold(s, "x") })
			return fmt.Sprint(ok, sf0(f, ok))
		})
		try("bynamefunc2 "+ty.String(), func() any {
			f, ok := ty.FieldByNameFunc(func(s string) bool { return strings.HasPrefix(s, "D") })
			return fmt.Sprint(ok, sf0(f, ok))
		})
		try("bynamefunc3 "+ty.String(), func() any {
			f, ok := ty.FieldByNameFunc(func(s string) bool { return s == "A" || s == "B" })
			return fmt.Sprint(ok, sf0(f, ok))
		})
	}
	try("field range", func() any { return T[Base]().Field(5) })
	try("field neg", func() any { return T[Base]().Field(-1) })
	try("field non", func() any { return T[int]().Field(0) })
	try("numfield non", func() any { return T[int]().NumField() })
	try("byname non", func() any { _, ok := T[int]().FieldByName("a"); return ok })
	try("byname ptr", func() any { _, ok := T[*Base]().FieldByName("ID"); return ok })
	try("bynamefunc non", func() any { _, ok := T[int]().FieldByNameFunc(func(string) bool { return true }); return ok })
	try("byindex", func() any { return sf(T[Top]().FieldByIndex([]int{0, 0, 0})) })
	try("byindex2", func() any { return sf(T[Top]().FieldByIndex([]int{0, 1, 1})) })
	try("byindex empty", func() any { return T[Top]().FieldByIndex(nil).Type })
	try("byindex bad", func() any { return T[Top]().FieldByIndex([]int{0, 9}) })
	try("byindex nonstruct", func() any { return T[int]().FieldByIndex([]int{0}) })
	try("tag", func() any {
		f, _ := T[Base]().FieldByName("ID")
		v, ok := f.Tag.Lookup("db")
		_, ok2 := f.Tag.Lookup("zz")
		return fmt.Sprint(f.Tag.Get("json"), v, ok, ok2)
	})
}
func sf0(f reflect.StructField, ok bool) string {
	if !ok {
		return fmt.Sprint(f.Name == "", f.Type == nil, f.Index == nil)
	}
	return sf(f)
}

func acc(v reflect.Value) string {
	if !v.IsValid() {
		return "invalid"
	}
	s := fmt.Sprintf("%s set=%v addr=%v iface=%v", v.Type(), v.CanSet(), v.CanAddr(), v.CanInterface())
	if v.Kind() == reflect.Int || v.Kind() == reflect.String {
		s += fmt.Sprint(" ", v)
	}
	return s
}

func testValueFields() {
	x := top()
	for _, v := range []reflect.Value{V(x).Elem(), V(*x)} {
		for _, n := range []string{"ID", "name", "Dup", "Only", "inner", "Exp", "unexp", "Extra", "Mid", "Base", "Other", "lower", "Stringer", "Fn", "hidden", "Named", "PB", "nope"} {
			try("vf "+n, func() any { return acc(v.FieldByName(n)) })
		}
		try("vfb", func() any { return acc(v.FieldByIndex([]int{0, 0, 0})) })
		try("vfb2", func() any { return acc(v.FieldByIndex([]int{1, 0})) })
		try("vfb3", func() any { return acc(v.FieldByIndex([]int{1, 1})) })
		try("vfb empty", func() any { return acc(v.FieldByIndex(nil)) })
		try("vfb nil ptr", func() any { return acc(v.FieldByIndex([]int{7, 0})) })
		try("vfb range", func() any { return acc(v.FieldByIndex([]int{70})) })
		try("vfberr", func() any { f, err := v.FieldByIndexErr([]int{7, 0}); return fmt.Sprint(acc(f), err) })
		try("vfberr ok", func() any { f, err := v.FieldByIndexErr([]int{0, 0, 0}); return fmt.Sprint(acc(f), err) })
		try("vfberr non", func() any { f, err := v.FieldByIndexErr([]int{3, 0}); return fmt.Sprint(acc(f), err) })
		try("vfbf", func() any { return acc(v.FieldByNameFunc(func(s string) bool { return s == "Only" })) })
		try("vfbf none", func() any { return acc(v.FieldByNameFunc(func(s string) bool { return s == "Dupx" })) })
	}
	try("nil emb", func() any { return acc(V(Mid{}).FieldByName("ID")) })
	try("nil emb err", func() any { _, err := V(Mid{}).FieldByIndexErr([]int{0, 0}); return err })
	try("nil pl", func() any { return acc(V(pl{}).FieldByName("Exp")) })
	try("pl", func() any { return acc(V(pl{&lower{1, 2}}).FieldByName("Exp")) })
	try("pl set", func() any { p := pl{&lower{1, 2}}; V(p).FieldByName("Exp").SetInt(9); return p.Exp })
	try("set promoted", func() any {
		V(x).Elem().FieldByName("ID").SetInt(77)
		V(x).Elem().FieldByName("Exp").SetInt(78)
		return fmt.Sprint(x.ID, x.Exp)
	})
	try("set lower", func() any { V(x).Elem().FieldByName("lower").Set(V(lower{})); return 0 })
	try("set unexp", func() any { V(x).Elem().FieldByName("unexp").SetInt(1); return 0 })
	try("iface unexp", func() any { return V(x).Elem().FieldByName("hidden").Interface() })
	try("fmt unexp", func() any { return fmt.Sprint(V(x).Elem().FieldByName("hidden"), V(x).Elem().FieldByName("lower")) })
	try("unexp chain", func() any {
		type in struct{ E struct{ F []int } }
		type o struct{ p in }
		v := V(&o{in{struct{ F []int }{[]int{1}}}}).Elem().Field(0).Field(0).Field(0)
		return acc(v) + acc(v.Index(0)) + acc(v.Addr())
	})
	try("fbn non", func() any { return V(1).FieldByName("x") })
	try("fbn ptr", func() any { return V(x).FieldByName("ID") })
	try("addr iface", func() any { return V(x).Elem().FieldByName("Named").Addr().Interface() == any(&x.Named) })
	try("addr iface2", func() any { return V(x).Elem().FieldByName("Extra").Addr().Interface() == any(&x.Extra) })
	try("addr ptr", func() any { return V(x).Elem().FieldByName("Named").Addr().Interface().(*Base) == &x.Named })
	try("addr set", func() any { V(x).Elem().FieldByName("Named").Addr().Interface().(*Base).Set(55); return x.Named.ID })
	try("elem addr", func() any { s := []Base{{ID: 1}}; return V(s).Index(0).Addr().Interface().(*Base) == &s[0] })
	try("local method", func() any { return V(x).Elem().Field(0).Field(0).Interface().(*Base) == x.Base })
	try("anon", func() any {
		a := struct {
			Base
			Z int
		}{Base{ID: 4}, 5}
		return fmt.Sprint(acc(V(a).FieldByName("ID")), acc(V(&a).Elem().FieldByName("Z")), V(a).NumMethod(), V(&a).NumMethod())
	})
}

func main() {
	testFields()
	testValueFields()
}
