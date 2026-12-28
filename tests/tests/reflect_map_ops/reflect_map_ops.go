// Reflection makes, reads, changes and iterates over maps as Go does, with its
// panics.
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

type P struct{ X, Y int32 }
type In struct {
	A int
	b string
}
type S struct {
	B    bool
	I    int
	I8   int8
	I64  int64
	U    uint
	U64  uint64
	F    float64
	F32  float32
	C    complex128
	Str  string
	Bs   []byte
	Sl   []int
	Arr  [3]int
	M    map[string]int
	P    *P
	V    P
	E    any
	Er   error
	Fn   func()
	Ch   chan int
	priv int
	ps   []int
	pm   map[string]int
	In
}
type MyInt int
type MyStr string
type MyBytes []byte
type MyB byte
type MyMap map[string]int
type MySl []MyInt
type MyArr [2]MyInt
type G[T any] struct {
	V  T
	S  []T
	M  map[string]T
	pv T
}
type Num struct{ N MyInt }

func (n Num) String() string { return fmt.Sprintf("Num(%d)", int(n.N)) }

var V = reflect.ValueOf

func T[A any]() reflect.Type { return reflect.TypeFor[A]() }
func desc(v reflect.Value) string {
	if !v.IsValid() {
		return "invalid"
	}
	s := fmt.Sprintf("%s %s set=%v addr=%v zero=%v", v.Kind(), v.Type(), v.CanSet(), v.CanAddr(), v.IsZero())
	switch v.Kind() {
	case reflect.Slice:
		s += fmt.Sprintf(" nil=%v len=%d cap=%v", v.IsNil(), v.Len(), v.Cap() >= v.Len())
	case reflect.Map:
		s += fmt.Sprintf(" nil=%v len=%d", v.IsNil(), v.Len())
	case reflect.Pointer, reflect.Interface, reflect.Func, reflect.Chan:
		s += fmt.Sprintf(" nil=%v", v.IsNil())
	}
	return s
}

func full() *S {
	return &S{true, 1, 2, 3, 4, 5, 1.5, 2.5, 1 + 2i, "s", []byte("ab"), []int{1, 2, 3}, [3]int{1, 2, 3}, map[string]int{"a": 1}, &P{1, 2}, P{3, 4}, 7, fmt.Errorf("e"), func() {}, make(chan int), 9, []int{4}, map[string]int{"z": 26}, In{5, "b"}}
}

func keys(m reflect.Value) string {
	var r []string
	it := m.MapRange()
	for it.Next() {
		r = append(r, fmt.Sprint(it.Key(), "=", it.Value()))
	}
	sort.Strings(r)
	return strings.Join(r, ",")
}

func testMaps() {
	try("mk", func() any { return desc(reflect.MakeMap(T[map[string]int]())) })
	try("mk size", func() any { return desc(reflect.MakeMapWithSize(T[MyMap](), 10)) })
	try("mk size neg", func() any { return desc(reflect.MakeMapWithSize(T[MyMap](), -10)) })
	try("mk bad", func() any { return desc(reflect.MakeMap(T[int]())) })
	try("set", func() any {
		m := reflect.MakeMap(T[map[P]string]())
		m.SetMapIndex(V(P{1, 2}), V("a"))
		m.SetMapIndex(V(P{1, 2}), V("b"))
		m.SetMapIndex(V(P{1, 3}), V("c"))
		return fmt.Sprint(keys(m), m.Interface().(map[P]string)[P{1, 2}])
	})
	try("del", func() any {
		m := map[P]string{{1, 2}: "x", {3, 4}: "y"}
		V(m).SetMapIndex(V(P{1, 2}), reflect.Value{})
		V(m).SetMapIndex(V(P{9, 2}), reflect.Value{})
		return m
	})
	try("del arr", func() any {
		m := map[[2]int]string{{1, 2}: "x", {3, 4}: "y"}
		V(m).SetMapIndex(V([2]int{1, 2}), reflect.Value{})
		return m
	})
	try("del iface", func() any {
		m := map[any]string{1: "x", "1": "y", P{1, 2}: "z", MyInt(1): "w"}
		V(m).SetMapIndex(V(1), reflect.Value{})
		V(m).SetMapIndex(V(P{1, 2}), reflect.Value{})
		return fmt.Sprint(len(m), m["1"], m[MyInt(1)])
	})
	try("nil set", func() any { var m map[string]int; V(m).SetMapIndex(V("a"), V(1)); return 0 })
	try("nil del", func() any { var m map[string]int; V(m).SetMapIndex(V("a"), reflect.Value{}); return m == nil })
	try("nil idx", func() any { var m map[string]int; return desc(V(m).MapIndex(V("a"))) })
	try("nil range", func() any { var m map[string]int; return keys(V(m)) })
	try("nil keys", func() any { var m map[string]int; return V(m).MapKeys() == nil })
	try("empty keys", func() any { m := map[string]int{}; return V(m).MapKeys() == nil })
	try("bad key", func() any { m := map[string]int{}; V(m).SetMapIndex(V(1), V(1)); return 0 })
	try("bad val", func() any { m := map[string]int{}; V(m).SetMapIndex(V("a"), V("b")); return 0 })
	try("bad idx", func() any { m := map[string]int{}; return desc(V(m).MapIndex(V(1))) })
	try("named key", func() any { m := map[MyStr]int{"a": 1}; return desc(V(m).MapIndex(V("a"))) })
	try("named key2", func() any { m := map[MyStr]int{"a": 1}; return desc(V(m).MapIndex(V(MyStr("a")))) })
	try("iface val", func() any {
		m := map[string]any{}
		V(m).SetMapIndex(V("a"), V(P{1, 2}))
		V(m).SetMapIndex(V("b"), V(3))
		V(m).SetMapIndex(V("n"), reflect.Zero(T[any]()))
		x := V(m).MapIndex(V("a"))
		n := V(m).MapIndex(V("n"))
		return fmt.Sprintf("%v %s %s %s", m, desc(x), desc(x.Elem()), desc(n))
	})
	try("struct val copy", func() any {
		m := map[string]P{"a": {1, 2}}
		v := V(m).MapIndex(V("a"))
		p := v.Interface().(P)
		p.X = 5
		return fmt.Sprint(m, v.CanSet(), v.Field(0).CanSet())
	})
	try("struct set copy", func() any {
		m := map[string]P{}
		p := P{1, 2}
		V(m).SetMapIndex(V("a"), V(&p).Elem())
		p.X = 7
		return m
	})
	try("unhash", func() any { m := map[any]int{}; V(m).SetMapIndex(V([]int{1}), V(1)); return 0 })
	try("unhash idx", func() any { m := map[any]int{1: 1}; return desc(V(m).MapIndex(V([]int{1}))) })
	try("range val", func() any {
		m := map[MyStr]MyInt{"a": 1}
		it := V(m).MapRange()
		it.Next()
		return desc(it.Key()) + desc(it.Value())
	})
	try("range before", func() any { return V(map[int]int{1: 1}).MapRange().Key() })
	try("range before v", func() any { return V(map[int]int{1: 1}).MapRange().Value() })
	try("range after", func() any { it := V(map[int]int{1: 1}).MapRange(); it.Next(); it.Next(); return it.Key() })
	try("range after v", func() any { it := V(map[int]int{1: 1}).MapRange(); it.Next(); it.Next(); return it.Value() })
	try("range after n", func() any { it := V(map[int]int{1: 1}).MapRange(); it.Next(); it.Next(); return it.Next() })
	try("range zero", func() any { it := &reflect.MapIter{}; return it.Next() })
	try("range reset", func() any {
		it := V(map[int]int{1: 1}).MapRange()
		it.Next()
		it.Reset(V(map[int]int{2: 3}))
		a := it.Next()
		r := fmt.Sprint(a, it.Key(), it.Value())
		it.Reset(reflect.Value{})
		return r
	})
	try("range reset bad", func() any { it := V(map[int]int{1: 1}).MapRange(); it.Reset(V(1)); return 0 })
	try("range del", func() any {
		m := map[int]int{1: 1, 2: 2, 3: 3}
		n := 0
		for it := V(m).MapRange(); it.Next(); {
			n++
			clear(m)
		}
		return n
	})
	try("iterkey", func() any {
		m := map[string]P{"a": {1, 2}}
		var k string
		var p P
		it := V(m).MapRange()
		it.Next()
		V(&k).Elem().SetIterKey(it)
		V(&p).Elem().SetIterValue(it)
		p.X = 6
		return fmt.Sprint(k, p, m)
	})
	try("iterkey iface", func() any {
		m := map[string]P{"a": {1, 2}}
		var k, v any
		it := V(m).MapRange()
		it.Next()
		V(&k).Elem().SetIterKey(it)
		V(&v).Elem().SetIterValue(it)
		return fmt.Sprintf("%#v %#v", k, v)
	})
	try("iterkey bad", func() any {
		var k int
		it := V(map[string]P{"a": {1, 2}}).MapRange()
		it.Next()
		V(&k).Elem().SetIterKey(it)
		return 0
	})
	try("iterkey before", func() any {
		var k string
		it := V(map[string]P{"a": {1, 2}}).MapRange()
		V(&k).Elem().SetIterKey(it)
		return 0
	})
	try("iterval before", func() any {
		var k P
		it := V(map[string]P{"a": {1, 2}}).MapRange()
		V(&k).Elem().SetIterValue(it)
		return 0
	})
	s := full()
	try("unexp map get", func() any {
		v := V(s).Elem().FieldByName("pm").MapIndex(V("z"))
		return fmt.Sprint(v, v.CanInterface())
	})
	try("unexp map set", func() any { V(s).Elem().FieldByName("pm").SetMapIndex(V("z"), V(1)); return 0 })
	try("unexp map range", func() any {
		it := V(s).Elem().FieldByName("pm").MapRange()
		it.Next()
		return fmt.Sprint(it.Key(), it.Value().CanInterface())
	})
	try("unexp key", func() any { V(map[int]int{}).SetMapIndex(V(s).Elem().FieldByName("priv"), V(1)); return 0 })
	try("unexp val", func() any { V(map[int]int{}).SetMapIndex(V(1), V(s).Elem().FieldByName("priv")); return 0 })
	try("nan", func() any {
		m := map[float64]int{}
		n := 0.0
		V(m).SetMapIndex(V(n/n), V(1))
		V(m).SetMapIndex(V(n/n), V(1))
		return fmt.Sprint(len(m), V(m).MapIndex(V(n/n)).IsValid(), len(V(m).MapKeys()))
	})
	try("generic bad", func() any { g := &G[MyStr]{}; V(g).Elem().Field(0).Set(V("x")); return 0 })
	try("generic unexp", func() any { g := &G[MyStr]{}; V(g).Elem().Field(3).SetString("x"); return 0 })
	try("set iface", func() any {
		var e any
		V(&e).Elem().Set(V(P{1, 2}))
		var er error
		V(&er).Elem().Set(V(fmt.Errorf("q")))
		return fmt.Sprintf("%#v %v", e, er)
	})
	try("set iface bad", func() any { var er error; V(&er).Elem().Set(V(1)); return 0 })
	try("set struct", func() any {
		a, b := P{1, 2}, P{3, 4}
		q := &a
		V(&a).Elem().Set(V(b))
		b.X = 9
		return fmt.Sprint(a, *q, b)
	})
	try("set arr", func() any {
		a, b := [2]int{1, 2}, [2]int{3, 4}
		q := a[:]
		V(&a).Elem().Set(V(b))
		b[0] = 9
		return fmt.Sprint(a, q, b)
	})
	try("set anon", func() any { a := struct{ X, Y int32 }{}; V(&a).Elem().Set(V(P{1, 2})); return a })
	try("set named slice", func() any { var a MySl; V(&a).Elem().Set(V([]MyInt{1})); return fmt.Sprintf("%#v", a) })
	try("set unexp src", func() any { x := 0; V(&x).Elem().Set(V(s).Elem().FieldByName("priv")); return 0 })
}

func main() {
	testMaps()
}
