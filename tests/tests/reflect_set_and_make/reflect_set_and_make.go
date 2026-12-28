// Reflection makes zero values, slices and channels, and sets values, as Go does,
// with its panics.
package main

import (
	"fmt"
	"reflect"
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

func zeros[A any](n string) {
	t := T[A]()
	try("zero "+n, func() any {
		return desc(reflect.Zero(t)) + fmt.Sprintf(" %#v %T", reflect.Zero(t).Interface(), reflect.Zero(t).Interface())
	})
	try("new "+n, func() any { p := reflect.New(t); return desc(p.Elem()) + " " + p.Type().String() })
	try("new iface "+n, func() any { p := reflect.New(t).Interface(); _, ok := p.(*A); return ok })
	try("setzero "+n, func() any {
		var a A
		v := V(&a).Elem()
		v.SetZero()
		return desc(v)
	})
	try("zero isvalid "+n, func() any { return reflect.Zero(t).Equal(reflect.Zero(t)) })
	try("zero set "+n, func() any { reflect.Zero(t).SetZero(); return 0 })
}

func testZero() {
	zeros[bool]("bool")
	zeros[int]("int")
	zeros[int8]("int8")
	zeros[int64]("int64")
	zeros[uint64]("uint64")
	zeros[uintptr]("uintptr")
	zeros[float32]("float32")
	zeros[complex64]("complex64")
	zeros[string]("string")
	zeros[[]int]("[]int")
	zeros[[]byte]("[]byte")
	zeros[[3]byte]("[3]byte")
	zeros[[2]string]("[2]string")
	zeros[[0]int]("[0]int")
	zeros[map[string]int]("map")
	zeros[*int]("*int")
	zeros[*P]("*P")
	zeros[P]("P")
	zeros[MyInt]("MyInt")
	zeros[MyStr]("MyStr")
	zeros[MyBytes]("MyBytes")
	zeros[MyMap]("MyMap")
	zeros[MyArr]("MyArr")
	zeros[Num]("Num")
	zeros[G[int]]("G")
	zeros[struct{ A int }]("anon")
	zeros[[2]struct{ A *int }]("arranon")
	try("zero any", func() any { return desc(reflect.Zero(T[any]())) })
	try("zero error", func() any { return desc(reflect.Zero(T[error]())) })
	try("zero func", func() any { return desc(reflect.Zero(T[func()]())) })
	try("zero chan", func() any { return desc(reflect.Zero(T[chan int]())) })
	try("zero nil", func() any { return desc(reflect.Zero(nil)) })
	try("new nil", func() any { return desc(reflect.New(nil)) })
	try("invalid setzero", func() any { reflect.Value{}.SetZero(); return 0 })
}

func full() *S {
	return &S{true, 1, 2, 3, 4, 5, 1.5, 2.5, 1 + 2i, "s", []byte("ab"), []int{1, 2, 3}, [3]int{1, 2, 3}, map[string]int{"a": 1}, &P{1, 2}, P{3, 4}, 7, fmt.Errorf("e"), func() {}, make(chan int), 9, []int{4}, map[string]int{"z": 26}, In{5, "b"}}
}

func testSetZeroFields() {
	s := full()
	v := V(s).Elem()
	arr := s.Arr[:]
	sl := s.Sl
	pp := s.P
	for i := 0; i < v.NumField(); i++ {
		n := v.Type().Field(i).Name
		try("before "+n, func() any { return desc(v.Field(i)) })
		try("sz "+n, func() any { v.Field(i).SetZero(); return desc(v.Field(i)) })
	}
	fmt.Println(arr, sl, *pp, s.In, s.V, s.priv)
	s = full()
	v = V(s).Elem()
	pv := &s.V
	v.SetZero()
	fmt.Println(s.I, s.priv, s.Str == "", *pv, s.Sl == nil, s.M == nil)
	try("notaddr", func() any { V(*s).Field(1).SetZero(); return 0 })
	try("elem", func() any { x := []P{{1, 2}, {3, 4}}; q := &x[1]; V(x).Index(1).SetZero(); return fmt.Sprint(x, *q) })
	try("embed unexp", func() any { v.FieldByName("In").Field(1).SetZero(); return 0 })
}

func testSetters() {
	s := full()
	v := V(s).Elem()
	f := func(n string) reflect.Value { return v.FieldByName(n) }
	for _, n := range []string{"B", "I", "I8", "U", "F", "F32", "C", "Str", "Bs", "Sl", "Arr", "M", "P", "E", "Fn", "Ch", "priv", "ps", "V"} {
		try("SetBool "+n, func() any { f(n).SetBool(true); return f(n).Bool() })
		try("SetInt "+n, func() any { f(n).SetInt(300); return f(n).Int() })
		try("SetUint "+n, func() any { f(n).SetUint(300); return f(n).Uint() })
		try("SetFloat "+n, func() any { f(n).SetFloat(0.1); return f(n).Float() })
		try("SetComplex "+n, func() any { f(n).SetComplex(3i); return f(n).Complex() })
		try("SetString "+n, func() any { f(n).SetString("new"); return f(n).String() })
		try("SetBytes "+n, func() any { f(n).SetBytes([]byte("xyz")); return string(f(n).Bytes()) })
		try("SetLen "+n, func() any { f(n).SetLen(1); return desc(f(n)) })
		try("SetCap "+n, func() any { f(n).SetCap(1); return desc(f(n)) })
		try("SetMapIndex "+n, func() any { f(n).SetMapIndex(V("k"), V(5)); return f(n).Len() })
		try("Grow "+n, func() any { f(n).Grow(1); return f(n).Len() })
		try("Clear "+n, func() any { f(n).Clear(); return f(n).Len() })
		try("Len "+n, func() any { return f(n).Len() })
		try("Cap "+n, func() any { return f(n).Cap() > 0 })
		try("IsNil "+n, func() any { return f(n).IsNil() })
		try("Elem "+n, func() any { return desc(f(n).Elem()) })
		try("Index "+n, func() any { return desc(f(n).Index(0)) })
		try("Index9 "+n, func() any { return desc(f(n).Index(99)) })
		try("MapIndex "+n, func() any { return desc(f(n).MapIndex(V("k"))) })
		try("Slice "+n, func() any { return desc(f(n).Slice(0, 1)) })
		try("NumField "+n, func() any { return f(n).NumField() })
		try("Field "+n, func() any { return desc(f(n).Field(0)) })
		try("Uint "+n, func() any { return f(n).Uint() })
		try("Int "+n, func() any { return f(n).Int() })
		try("String "+n, func() any { return f(n).String() })
		try("Bytes "+n, func() any { return f(n).Bytes() })
		try("MapRange "+n, func() any { f(n).MapRange(); return 0 })
		try("MapKeys "+n, func() any { return len(f(n).MapKeys()) })
		try("Interface "+n, func() any { f(n).Interface(); return 0 })
		try("Set "+n, func() any { f(n).Set(V(int(4))); return desc(f(n)) })
		try("SetNil "+n, func() any { f(n).Set(reflect.Value{}); return desc(f(n)) })
	}
	var z reflect.Value
	try("z SetInt", func() any { z.SetInt(1); return 0 })
	try("z SetString", func() any { z.SetString(""); return 0 })
	try("z SetBytes", func() any { z.SetBytes(nil); return 0 })
	try("z SetLen", func() any { z.SetLen(0); return 0 })
	try("z SetMapIndex", func() any { z.SetMapIndex(z, z); return 0 })
	try("z Set", func() any { z.Set(z); return 0 })
	try("z Len", func() any { return z.Len() })
	try("z Type", func() any { return z.Type() })
	try("z Kind", func() any { return z.Kind() })
	try("z String", func() any { return z.String() })
	try("z IsNil", func() any { return z.IsNil() })
	try("z IsZero", func() any { return z.IsZero() })
	try("z Interface", func() any { return z.Interface() })
	try("z Elem", func() any { return z.Elem() })
	try("z Int", func() any { return z.Int() })
	try("z NumMethod", func() any { return z.NumMethod() })
	try("z CanInt", func() any {
		return []bool{z.CanInt(), z.CanUint(), z.CanFloat(), z.CanComplex(), z.CanSet(), z.CanAddr(), z.CanInterface()}
	})
	try("z Field", func() any { return z.Field(0) })
	try("z NumField", func() any { return z.NumField() })
	try("z Index", func() any { return z.Index(0) })
	try("z MapRange", func() any { return z.MapRange() })
	try("z Method", func() any { return z.Method(0) })
	try("z MethodByName", func() any { return z.MethodByName("X") })
	try("z Addr", func() any { return z.Addr() })
	try("z Call", func() any { return z.Call(nil) })
	try("z Slice", func() any { return z.Slice(0, 0) })
	try("z Comparable", func() any { return z.Comparable() })
	try("z Equal", func() any { return z.Equal(z) })
	try("z Bool", func() any { return z.Bool() })
	try("z Bytes", func() any { return z.Bytes() })
	try("z Cap", func() any { return z.Cap() })
	try("z Clear", func() any { z.Clear(); return 0 })
	try("z Grow", func() any { z.Grow(1); return 0 })
	try("z FieldByName", func() any { return z.FieldByName("a") })

	fmt.Println(s.I8, s.U, s.F32, s.Str)
	var mi MyInt
	var ms MyStr
	var mb MyBytes
	var mbb []MyB
	var ab [3]byte
	try("named", func() any {
		V(&mi).Elem().SetInt(7)
		V(&ms).Elem().SetString("q")
		V(&mb).Elem().SetBytes([]byte("w"))
		return fmt.Sprintf("%#v %#v %#v", mi, ms, mb)
	})
	try("mybs", func() any { V(&mbb).Elem().SetBytes([]byte("w")); return fmt.Sprintf("%#v", mbb) })
	try("mybs bytes", func() any { return V(mbb).Bytes() })
	try("arr bytes", func() any { b := V(&ab).Elem().Bytes(); b[1] = 5; return ab })
	try("arr bytes noaddr", func() any { return V(ab).Bytes() })
	try("setbytes share", func() any { b := []byte("abc"); V(&mb).Elem().SetBytes(b); b[0] = 'z'; return string(mb) })
	try("setbytes nil", func() any { V(&mb).Elem().SetBytes(nil); return mb == nil })
	try("overflow", func() any { var a int8; V(&a).Elem().SetInt(200); return a })
	try("overflow u", func() any { var a uint8; V(&a).Elem().SetUint(300); return a })
	try("overflow 32", func() any { var a uint32; V(&a).Elem().SetUint(1 << 33); return a })
	try("overflow u64", func() any { var a uint64; V(&a).Elem().SetUint(1<<64 - 1); return a })
	try("overflow i64", func() any { var a int64; V(&a).Elem().SetInt(-1 << 63); return a })
}

func testSlices() {
	try("mk", func() any { return desc(reflect.MakeSlice(T[[]int](), 2, 5)) })
	try("mk named", func() any { return fmt.Sprintf("%#v", reflect.MakeSlice(T[MySl](), 2, 5).Interface()) })
	try("mk struct", func() any {
		v := reflect.MakeSlice(T[[]P](), 2, 3)
		v.Index(0).Field(0).SetInt(4)
		return fmt.Sprintf("%#v %v", v.Interface(), v.Slice(0, 3))
	})
	try("mk arr", func() any {
		v := reflect.MakeSlice(T[[][2]int](), 2, 3)
		v.Index(0).Index(1).SetInt(4)
		return fmt.Sprintf("%#v", v.Interface())
	})
	try("mk bytes", func() any { return fmt.Sprintf("%#v", reflect.MakeSlice(T[[]byte](), 2, 5).Interface().([]byte)) })
	try("mk iface", func() any { return fmt.Sprintf("%#v", reflect.MakeSlice(T[[]any](), 2, 5).Interface()) })
	try("mk neg", func() any { return reflect.MakeSlice(T[[]int](), -1, 5) })
	try("mk negcap", func() any { return reflect.MakeSlice(T[[]int](), 0, -5) })
	try("mk lencap", func() any { return reflect.MakeSlice(T[[]int](), 3, 2) })
	try("mk notslice", func() any { return reflect.MakeSlice(T[[2]int](), 3, 2) })
	try("app", func() any {
		s := make([]int, 1, 4)
		v := reflect.Append(V(s), V(5), V(6))
		return fmt.Sprint(v, desc(v), s[:3])
	})
	try("app grow", func() any { v := reflect.Append(V([]int{1}), V(2)); return fmt.Sprint(v, v.Len()) })
	try("app nil", func() any { v := reflect.Append(V([]int(nil)), V(2)); return fmt.Sprint(v, v.Len()) })
	try("app none", func() any { v := reflect.Append(V([]int(nil))); return desc(v) })
	try("app iface", func() any {
		v := reflect.Append(V([]any{}), V(2), V("x"), V(P{1, 2}))
		return fmt.Sprintf("%#v", v.Interface())
	})
	try("app bad", func() any { return reflect.Append(V([]int{}), V("x")) })
	try("app named", func() any { return reflect.Append(V(MySl{1}), V(MyInt(2))).Type().String() })
	try("app namedbad", func() any { return reflect.Append(V(MySl{1}), V(2)).Type().String() })
	try("app notslice", func() any { return reflect.Append(V(1), V(2)) })
	try("app zero", func() any { return reflect.Append(V([]int{}), reflect.Value{}) })
	try("app struct copy", func() any { p := P{1, 2}; v := reflect.Append(V([]P{}), V(&p).Elem()); p.X = 9; return v })
	try("app arr copy", func() any { p := [2]int{1, 2}; v := reflect.Append(V([][2]int{}), V(&p).Elem()); p[0] = 9; return v })
	try("app bytes", func() any { return fmt.Sprintf("%#v", reflect.Append(V([]byte("a")), V(byte('b'))).Interface()) })
	try("appslice", func() any { return reflect.AppendSlice(V([]int{1}), V([]int{2, 3})) })
	try("appslice named", func() any { return reflect.AppendSlice(V(MySl{1}), V([]MyInt{2, 3})).Type().String() })
	try("appslice bad", func() any { return reflect.AppendSlice(V([]int{1}), V([]string{"2"})) })
	try("appslice bad2", func() any { return reflect.AppendSlice(V([]int{1}), V(MySl{2})) })
	try("appslice arr", func() any { return reflect.AppendSlice(V([]int{1}), V([1]int{2})) })
	try("appslice str", func() any { return reflect.AppendSlice(V([]byte{1}), V("ab")) })
	try("appslice self", func() any { s := []int{1, 2}; return reflect.AppendSlice(V(s), V(s)) })
	try("appslice struct", func() any { s := []P{{1, 2}}; v := reflect.AppendSlice(V([]P{}), V(s)); s[0].X = 7; return v })
	try("copy", func() any { d := make([]int, 2); n := reflect.Copy(V(d), V([]int{4, 5, 6})); return fmt.Sprint(n, d) })
	try("copy str", func() any { d := make([]byte, 2); n := reflect.Copy(V(d), V("héy")); return fmt.Sprint(n, d) })
	try("copy mystr", func() any { d := make([]byte, 2); n := reflect.Copy(V(d), V(MyStr("xyz"))); return fmt.Sprint(n, d) })
	try("copy arr", func() any { var d [3]int; n := reflect.Copy(V(&d).Elem(), V([]int{4, 5})); return fmt.Sprint(n, d) })
	try("copy arr noaddr", func() any { var d [3]int; return reflect.Copy(V(d), V([]int{4, 5})) })
	try("copy from arr", func() any { d := make([]int, 2); n := reflect.Copy(V(d), V([3]int{4, 5, 6})); return fmt.Sprint(n, d) })
	try("copy bad", func() any { return reflect.Copy(V([]int{1}), V([]int8{1})) })
	try("copy named", func() any { return reflect.Copy(V([]MyInt{1}), V([]int{1})) })
	try("copy notslice", func() any { return reflect.Copy(V(1), V([]int8{1})) })
	try("copy notslice2", func() any { return reflect.Copy(V([]int{1}), V(1)) })
	try("copy overlap", func() any { s := []int{1, 2, 3, 4}; reflect.Copy(V(s[1:]), V(s)); return s })
	try("copy structs", func() any {
		s := []P{{1, 2}, {3, 4}}
		d := make([]P, 2)
		reflect.Copy(V(d), V(s))
		s[0].X = 99
		return d
	})
	try("copy unexp", func() any { s := full(); return reflect.Copy(V(s).Elem().FieldByName("ps"), V([]int{1})) })
	try("copy unexp src", func() any { s := full(); return reflect.Copy(V([]int{1}), V(s).Elem().FieldByName("ps")) })
	try("append unexp", func() any { s := full(); return reflect.Append(V(s).Elem().FieldByName("ps"), V(1)) })
	try("setlen", func() any {
		s := make([]int, 2, 4)
		v := V(&s).Elem()
		v.SetLen(3)
		return fmt.Sprint(s, len(s), cap(s))
	})
	try("setlen big", func() any { s := make([]int, 2, 4); v := V(&s).Elem(); v.SetLen(5); return 0 })
	try("setlen neg", func() any { s := make([]int, 2, 4); v := V(&s).Elem(); v.SetLen(-1); return 0 })
	try("setlen noset", func() any { s := make([]int, 2, 4); V(s).SetLen(1); return 0 })
	try("setcap", func() any {
		s := make([]int, 2, 4)
		v := V(&s).Elem()
		v.SetCap(3)
		return fmt.Sprint(s, len(s), cap(s))
	})
	try("setcap small", func() any { s := make([]int, 2, 4); v := V(&s).Elem(); v.SetCap(1); return 0 })
	try("setcap big", func() any { s := make([]int, 2, 4); v := V(&s).Elem(); v.SetCap(5); return 0 })
	try("setlen bytes", func() any {
		s := make([]byte, 2, 4)
		v := V(&s).Elem()
		v.SetLen(3)
		v.SetCap(3)
		return fmt.Sprint(s, len(s), cap(s))
	})
	try("setlen nil", func() any { var s []int; v := V(&s).Elem(); v.SetLen(0); v.SetCap(0); return s == nil })
	try("slice3", func() any { return desc(V([]int{1, 2, 3, 4}).Slice3(1, 2, 3)) })
	try("slice3 bad", func() any { return desc(V([]int{1, 2, 3, 4}).Slice3(1, 2, 9)) })
	try("slice3 str", func() any { return desc(V("abc").Slice3(1, 2, 3)) })
	try("slice bad", func() any { return desc(V([]int{1, 2, 3, 4}).Slice(3, 2)) })
	try("slice strbad", func() any { return desc(V("abc").Slice(1, 9)) })
	try("slice mystr", func() any { return desc(V(MyStr("abc")).Slice(1, 2)) })
	try("slice arr", func() any {
		a := MyArr{1, 2}
		v := V(&a).Elem().Slice(0, 1)
		v.Index(0).SetInt(8)
		return fmt.Sprint(a, v.Type(), v.Cap())
	})
	try("slice arr noaddr", func() any { a := MyArr{1, 2}; return V(a).Slice(0, 1) })
	try("slice3 arr", func() any { a := [4]int{1, 2}; return desc(V(&a).Elem().Slice3(0, 1, 2)) })
	try("grow", func() any { s := []int{1}; v := V(&s).Elem(); v.Grow(10); return fmt.Sprint(len(s), cap(s) >= 11, s) })
	try("grow neg", func() any { s := []int{1}; v := V(&s).Elem(); v.Grow(-10); return 0 })
	try("grow then set", func() any { s := []P{{1, 2}}; v := V(&s).Elem(); v.Grow(2); v.SetLen(3); return s })
	try("clear", func() any { s := []P{{1, 2}, {3, 4}}; V(s).Clear(); return s })
	try("clear map", func() any { s := map[int]int{1: 2}; V(s).Clear(); return s })
	try("clear nilmap", func() any { var s map[int]int; V(s).Clear(); return s })
	try("clear str", func() any { V("x").Clear(); return 0 })
	try("idx str", func() any { v := V("héy").Index(1); return fmt.Sprint(v, desc(v)) })
	try("idx arr", func() any { v := V([2]int{1, 2}).Index(1); return fmt.Sprint(v, desc(v)) })
	try("idx neg", func() any { return V([]int{1}).Index(-1) })
	try("idx arrneg", func() any { return V([1]int{1}).Index(1) })
	try("idx strneg", func() any { return V("a").Index(1) })
	try("ptr arr len", func() any { a := [3]int{}; return fmt.Sprint(V(&a).Len(), V(&a).Cap()) })
	try("ptr len", func() any { a := 1; return V(&a).Len() })
	try("nil arr ptr len", func() any { var a *[3]int; return V(a).Len() })
	try("chan", func() any { c := reflect.MakeChan(T[chan int](), 2); c.Send(V(3)); return fmt.Sprint(c.Len(), c.Cap()) })
	try("chan neg", func() any { return reflect.MakeChan(T[chan int](), -2) })
	try("chan dir", func() any { return reflect.MakeChan(T[<-chan int](), 2) })
	try("chan not", func() any { return reflect.MakeChan(T[int](), 2) })
}

func main() {
	testZero()
	testSetZeroFields()
	testSetters()
	testSlices()
}
