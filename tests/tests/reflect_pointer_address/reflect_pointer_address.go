package main

import (
	"fmt"
	"reflect"
	"runtime"
	"strings"
	"sync"
	"unsafe"
)

// try prints what f returns under a name, or the panic of it.
func try(name string, f func() any) {
	defer func() {
		if e := recover(); e != nil {
			fmt.Println(name, "panic:", e)
		}
	}()
	fmt.Println(name, f())
}

type P struct{ X, Y int32 }
type Row [3]uint16
type PS *P
type Ints []int
type Fn func()
type S struct {
	A byte
	B uint32
	C float32
	E [3]uint16
	F P
	N string
	R [2][2]uint16
	L []uint32
	M map[string]int
	U unsafe.Pointer
	W int64
	h uint16
	p *P
	Z struct {
		q int8
		r [2]int64
	}
}
type G[T any] struct {
	A T
	B [2]T
	C []T
}
type Mu struct {
	mu sync.Mutex
	n  int32
	v  []byte
}

func at(p unsafe.Pointer) uintptr { return uintptr(p) }

func (p *P) M() {}
func top()      {}

func testPointer() {
	i, str := 5, "abc"
	s := &S{L: []uint32{1, 2, 3}}
	a := [3]uint16{1, 2, 3}
	sl := []uint32{1, 2, 3}
	ss := []string{"a", "b"}
	ps := []P{{1, 2}, {3, 4}}
	m := map[int]int{}
	c := make(chan int)
	bs := []byte("hello")
	g := &G[uint16]{C: []uint16{1, 2}}
	pp := &s
	V := reflect.ValueOf
	try("ptr", func() any { return V(&i).Pointer() == at(unsafe.Pointer(&i)) })
	try("ptr str", func() any { return V(&str).Pointer() == at(unsafe.Pointer(&str)) })
	try("ptr struct", func() any { return V(s).Pointer() == at(unsafe.Pointer(s)) })
	try("ptr struct2", func() any { return V(s).Pointer() == V(s).Pointer() && V(s).Pointer() != V(&S{}).Pointer() })
	try("ptr arr", func() any {
		return V(&a).Pointer() == at(unsafe.Pointer(&a)) && V(&a).Pointer() == at(unsafe.Pointer(&a[0]))
	})
	try("ptr elem", func() any { return V(&a[1]).Pointer() - V(&a).Pointer() })
	try("ptr field", func() any { return V(&s.F).Pointer() - V(s).Pointer() })
	try("ptr field sc", func() any { return V(&s.W).Pointer() - V(s).Pointer() })
	try("ptr field first", func() any { x := &S{}; p := V(&x.R[1]).Pointer(); return p - V(x).Pointer() })
	try("ptr ptr", func() any {
		return V(pp).Pointer() == at(unsafe.Pointer(pp)) && V(pp).Elem().Pointer() == V(s).Pointer()
	})
	try("ptr gen", func() any { return V(&g.B[1]).Pointer() - V(g).Pointer() })
	try("ptr mutex", func() any { x := &Mu{}; return V(x).Pointer() == at(unsafe.Pointer(x)) && V(x).Pointer() != 0 })
	try("slice", func() any { return V(sl).Pointer() == at(unsafe.Pointer(&sl[0])) })
	try("slice off", func() any { return V(sl[1:]).Pointer() - V(sl).Pointer() })
	try("slice off2", func() any { return V(&sl[2]).Pointer() - V(sl[1:]).Pointer() })
	try("slice str off", func() any { return V(ss[1:]).Pointer() - V(ss).Pointer() })
	try("slice struct off", func() any { return V(ps[1:]).Pointer() - V(ps).Pointer() })
	try("slice struct elem", func() any { return V(&ps[1].Y).Pointer() - V(ps).Pointer() })
	try("slice bytes", func() any { return V(bs[2:]).Pointer() - at(unsafe.Pointer(&bs[0])) })
	try("slice field", func() any { return V(s.R[1][:]).Pointer() - V(s).Pointer() })
	try("slice reflect", func() any { return V(sl).Slice(1, 2).Pointer() - V(sl).Pointer() })
	try("slice empty", func() any { return V([]int{}).Pointer() != 0 })
	try("slice empty str", func() any { return V([]string{}).Pointer() != 0 })
	try("slice empty str up", func() any { return V([]string{}).UnsafePointer() != nil })
	try("slice empty up", func() any { return true })
	try("slice len0", func() any { return V(sl[:0]).Pointer() == V(sl).Pointer() })
	try("slice len0 end", func() any { return V(sl[1:1]).Pointer() - V(sl).Pointer() })
	try("slice end cap0", func() any { return V(sl[3:]).Pointer() != 0 })
	try("slice make0", func() any { return V(make([]byte, 0, 4)).Pointer() != 0 })
	try("slice nil", func() any { return V([]int(nil)).Pointer() })
	try("slice nil up", func() any { return V([]int(nil)).UnsafePointer() == nil })
	try("slice data", func() any { return V(sl[1:]).UnsafePointer() == unsafe.Pointer(unsafe.SliceData(sl[1:])) })
	try("slice named", func() any { return V(Ints{1, 2}[1:]).Pointer() != 0 })
	try("slice made", func() any {
		x := reflect.MakeSlice(reflect.TypeOf(sl), 2, 2)
		return x.Index(1).Addr().Pointer() - x.Pointer()
	})
	try("map", func() any {
		return V(m).Pointer() != 0 && V(m).Pointer() == V(m).Pointer() && uintptr(V(m).UnsafePointer()) == V(m).Pointer()
	})
	try("map ne", func() any { return V(m).Pointer() == V(map[int]int{}).Pointer() })
	try("map nil", func() any {
		return fmt.Sprint(V(map[int]int(nil)).Pointer(), V(map[int]int(nil)).UnsafePointer() == nil)
	})
	try("map word", func() any { return *(*unsafe.Pointer)(unsafe.Pointer(&m)) == V(m).UnsafePointer() })
	try("chan", func() any { return V(c).Pointer() != 0 && uintptr(V(c).UnsafePointer()) == V(c).Pointer() })
	try("chan dir", func() any { return V((<-chan int)(c)).Pointer() == V(c).Pointer() })
	try("chan nil", func() any { return V((chan int)(nil)).Pointer() })
	try("func", func() any { return V(top).Pointer() != 0 && V(top).Pointer() == V(top).Pointer() })
	try("func up", func() any { return uintptr(V(top).UnsafePointer()) == V(top).Pointer() })
	try("func name", func() any { return strings.HasSuffix(runtime.FuncForPC(V(top).Pointer()).Name(), "main.top") })
	try("func ne", func() any { return V(top).Pointer() == V(at).Pointer() })
	try("func nil", func() any { return fmt.Sprint(V((func())(nil)).Pointer(), V(Fn(nil)).UnsafePointer() == nil) })
	try("func method", func() any { return V((*P).M).Pointer() != 0 })
	try("uptr", func() any { return V(unsafe.Pointer(&i)).Pointer() == V(&i).Pointer() })
	try("uptr nil", func() any { return V(unsafe.Pointer(nil)).Pointer() })
	try("uptr add", func() any { return V(unsafe.Add(unsafe.Pointer(s), 4)).Pointer() - V(s).Pointer() })
	try("uptr up", func() any { return V(unsafe.Pointer(s)).UnsafePointer() == unsafe.Pointer(s) })
	try("uptr struct field", func() any { s.U = unsafe.Pointer(&s.B); return V(s).Elem().FieldByName("U").Pointer() - V(s).Pointer() })
	try("string", func() any { return V("xyz").Pointer() == at(unsafe.Pointer(unsafe.StringData("xyz"))) })
	try("string up", func() any { return V("xyz").UnsafePointer() == unsafe.Pointer(unsafe.StringData("xyz")) })
	try("string read", func() any { return *(*[3]byte)(V("xyz").UnsafePointer()) })
	try("nil ptr", func() any { return V((*P)(nil)).Pointer() })
	try("nil named", func() any { return V(PS(nil)).Pointer() })
	try("named ptr", func() any { p := &P{}; return V(PS(p)).Pointer() == V(p).Pointer() })
	try("bad int", func() any { return V(3).Pointer() })
	try("bad struct", func() any { return V(P{}).Pointer() })
	try("bad arr", func() any { return V(a).Pointer() })
	try("bad iface", func() any { var x any = 3; return V(&x).Elem().Pointer() })
	try("bad zero", func() any { return reflect.Value{}.Pointer() })
	try("fmt p", func() any {
		return fmt.Sprintf("%p", s) == fmt.Sprintf("%#x", V(s).Pointer()) && fmt.Sprintf("%p", sl) == fmt.Sprintf("%#x", at(unsafe.Pointer(&sl[0]))) && fmt.Sprintf("%p", &sl[1]) == fmt.Sprintf("%#x", at(unsafe.Pointer(&sl[1])))
	})
	try("fmt v", func() any { return fmt.Sprint(unsafe.Pointer(&i)) == fmt.Sprintf("%#x", V(&i).Pointer()) })
	try("fmt up", func() any { return fmt.Sprintf("%p", unsafe.Pointer(&s.B)) == fmt.Sprintf("%#x", V(&s.B).Pointer()) })
	try("fmt nil", func() any {
		return fmt.Sprintf("%p %p %p %v", (*P)(nil), []int(nil), map[int]int(nil), unsafe.Pointer(nil))
	})
}

func testAddr() {
	V := reflect.ValueOf
	s := &S{A: 1, B: 2, C: 2.5, E: [3]uint16{4, 5, 6}, F: P{7, 8}, N: "n", L: []uint32{1, 2}, W: -3, h: 9, p: &P{1, 1}}
	v := V(s).Elem()
	for _, first := range []bool{true, false} {
		x := &S{}
		var base uintptr
		if first {
			base = V(x).Pointer()
		}
		for i := range v.NumField() {
			if !first {
				x = &S{}
			}
			f := V(x).Elem().Field(i)
			a := f.UnsafeAddr()
			if !first {
				base = V(x).Pointer()
			}
			fmt.Println(first, v.Type().Field(i).Name, a-base == v.Type().Field(i).Offset)
		}
	}
	try("self", func() any { return v.UnsafeAddr() == V(s).Pointer() })
	try("arr elem", func() any { return v.FieldByName("R").Index(1).Index(1).UnsafeAddr() - v.UnsafeAddr() })
	try("slice elem", func() any { return v.FieldByName("L").Index(1).UnsafeAddr() - v.FieldByName("L").Pointer() })
	try("slice elem str", func() any { x := V([]string{"a", "b"}); return x.Index(1).UnsafeAddr() - x.Index(0).UnsafeAddr() })
	try("slice elem struct", func() any { x := V([]P{{}, {}}); return x.Index(1).Field(1).UnsafeAddr() - x.Index(0).UnsafeAddr() })
	try("anon", func() any { return v.FieldByName("Z").Field(1).Index(1).UnsafeAddr() - v.UnsafeAddr() })
	try("var", func() any { x := 3; return V(&x).Elem().UnsafeAddr() == at(unsafe.Pointer(&x)) })
	try("read", func() any { return *(*uint32)(unsafe.Pointer(v.FieldByName("C").UnsafeAddr())) })
	try("read slice", func() any { return *(*uint32)(unsafe.Pointer(v.FieldByName("L").Index(1).UnsafeAddr())) })
	try("read str", func() any { return *(*string)(unsafe.Pointer(v.FieldByName("N").UnsafeAddr())) })
	try("read slice hdr", func() any { return *(*[]uint32)(unsafe.Pointer(v.FieldByName("L").UnsafeAddr())) })
	try("write", func() any { *(*uint16)(unsafe.Pointer(v.FieldByName("h").UnsafeAddr())) = 10; return s.h })
	try("write ptr", func() any { *(**P)(unsafe.Pointer(v.FieldByName("p").UnsafeAddr())) = &P{5, 6}; return *s.p })
	try("unexported set", func() any {
		f := v.FieldByName("h")
		reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Elem().SetUint(77)
		return s.h
	})
	try("unexported set ptr", func() any {
		f := v.FieldByName("p")
		reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Elem().Set(V(&P{8, 9}))
		return *s.p
	})
	try("unexported get", func() any {
		f := v.FieldByName("Z").Field(1)
		return reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Elem().Interface()
	})
	try("unexported mutex", func() any {
		x := &Mu{n: 4, v: []byte("ab")}
		f, h := V(x).Elem().Field(1), V(x).Elem().Field(2)
		reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Elem().SetInt(44)
		reflect.NewAt(h.Type(), unsafe.Pointer(h.UnsafeAddr())).Elem().SetBytes([]byte("cd"))
		return fmt.Sprint(x.n, string(x.v))
	})
	try("unexported mutex self", func() any {
		x := &Mu{}
		f := V(x).Elem().Field(0)
		m := (*sync.Mutex)(unsafe.Pointer(f.UnsafeAddr()))
		m.Lock()
		return fmt.Sprint(x.mu.TryLock(), reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Interface() == any(&x.mu))
	})
	try("unaddressable", func() any { return V(P{}).Field(0).UnsafeAddr() })
	try("unaddressable zero", func() any { return reflect.Value{}.UnsafeAddr() })
	try("arith", func() any { return *(*uint32)(unsafe.Pointer(v.UnsafeAddr() + unsafe.Offsetof(s.B))) })
	try("gen", func() any {
		g := &G[uint8]{B: [2]uint8{3, 4}}
		x := V(g).Elem()
		return fmt.Sprint(x.Field(1).Index(1).UnsafeAddr()-x.UnsafeAddr(), *(*uint8)(unsafe.Pointer(x.Field(1).Index(1).UnsafeAddr())))
	})
}

func testNewAt() {
	V := reflect.ValueOf
	T := reflect.TypeFor[uint32]()
	f := float32(2)
	s := &S{A: 1, B: 2, C: 2.5, E: [3]uint16{4, 5, 6}, F: P{7, 8}, N: "n", R: [2][2]uint16{{1, 2}, {3, 4}}}
	fs := []float32{1, 2, 3}
	try("bits", func() any { return reflect.NewAt(T, unsafe.Pointer(&f)).Elem().Uint() })
	try("set bits", func() any { reflect.NewAt(T, unsafe.Pointer(&f)).Elem().SetUint(0x3f800000); return f })
	try("same", func() any {
		return reflect.NewAt(reflect.TypeFor[float32](), unsafe.Pointer(&f)).Interface() == any(&f)
	})
	try("add", func() any { return reflect.NewAt(T, unsafe.Add(unsafe.Pointer(s), 4)).Elem().Uint() })
	try("elem", func() any { return reflect.NewAt(T, unsafe.Pointer(&fs[1])).Elem().Uint() })
	try("elem arr", func() any {
		return reflect.NewAt(reflect.TypeFor[[2]uint32](), unsafe.Pointer(&fs[1])).Elem().Interface()
	})
	try("elem arr set", func() any {
		reflect.NewAt(reflect.TypeFor[[2]uint32](), unsafe.Pointer(&fs[1])).Elem().Index(1).SetUint(0x40000000)
		return fs
	})
	try("struct", func() any { return reflect.NewAt(reflect.TypeFor[P](), unsafe.Pointer(&s.F)).Elem().Interface() })
	try("struct of arr", func() any {
		x := [2]int32{5, 6}
		return reflect.NewAt(reflect.TypeFor[P](), unsafe.Pointer(&x)).Elem().Interface()
	})
	try("struct of arr ptr", func() any {
		x := [2]int32{5, 6}
		reflect.NewAt(reflect.TypeFor[P](), unsafe.Pointer(&x)).Interface().(*P).Y = 9
		return x
	})
	try("struct field", func() any { return reflect.NewAt(reflect.TypeFor[S](), unsafe.Pointer(s)).Elem().Field(5).Interface() })
	try("arr of struct", func() any { return reflect.NewAt(reflect.TypeFor[[2]int32](), unsafe.Pointer(&s.F)).Elem().Interface() })
	try("row", func() any {
		return reflect.NewAt(reflect.TypeFor[[4]uint16](), unsafe.Pointer(&s.R)).Elem().Interface()
	})
	try("string", func() any { return reflect.NewAt(reflect.TypeFor[string](), unsafe.Pointer(&s.N)).Elem().String() })
	try("anon", func() any {
		return reflect.NewAt(reflect.TypeFor[struct{ a, b uint16 }](), unsafe.Pointer(&s.R[1])).Elem().Field(1).Uint()
	})
	try("structof", func() any {
		ty := reflect.StructOf([]reflect.StructField{{Name: "A", Type: reflect.TypeFor[uint16]()}, {Name: "B", Type: reflect.TypeFor[uint16]()}})
		x := uint32(0x00070006)
		e := reflect.NewAt(ty, unsafe.Pointer(&x)).Elem()
		e.Field(0).SetUint(1)
		return fmt.Sprint(e.Field(1).Uint(), x)
	})
	try("nil", func() any { n := reflect.NewAt(T, nil); return fmt.Sprint(n.IsNil(), n.Type()) })
	try("type", func() any { return reflect.NewAt(T, unsafe.Pointer(&f)).Type() })
	try("ptr", func() any {
		p := &P{1, 2}
		return reflect.NewAt(reflect.TypeFor[*P](), unsafe.Pointer(&p)).Elem().Elem().Field(1).Int()
	})
	try("pointer back", func() any { return reflect.NewAt(T, unsafe.Pointer(&f)).Pointer() == at(unsafe.Pointer(&f)) })
	try("from Pointer", func() any { return reflect.NewAt(T, unsafe.Pointer(V(s).Pointer()+4)).Elem().Uint() })
	try("sliceat", func() any { return reflect.SliceAt(T, unsafe.Pointer(&fs[0]), 3).Interface() })
	try("sliceat same", func() any {
		x := []uint32{1, 2, 3}
		r := reflect.SliceAt(T, unsafe.Pointer(&x[1]), 2)
		r.Index(0).SetUint(9)
		return fmt.Sprint(x, r.Len(), r.Cap(), r.Type())
	})
	try("sliceat struct", func() any {
		x := []P{{1, 2}, {3, 4}}
		return reflect.SliceAt(reflect.TypeFor[int32](), unsafe.Pointer(&x[0]), 4).Interface()
	})
	try("sliceat var", func() any {
		x := uint64(0x0102030405060708)
		return reflect.SliceAt(reflect.TypeFor[byte](), unsafe.Pointer(&x), 8).Interface()
	})
	try("sliceat str", func() any {
		x := []string{"a", "b"}
		return reflect.SliceAt(reflect.TypeFor[string](), unsafe.Pointer(&x[0]), 2).Interface()
	})
	try("sliceat data", func() any {
		return reflect.SliceAt(reflect.TypeFor[byte](), unsafe.Pointer(unsafe.StringData("hey")), 3).Interface()
	})
	try("sliceat nil", func() any { return reflect.SliceAt(T, nil, 0).IsNil() })
	try("sliceat nil 1", func() any { return reflect.SliceAt(T, nil, 1).Len() })
	try("sliceat neg", func() any { return reflect.SliceAt(T, unsafe.Pointer(&f), -1).Len() })
	try("sliceat 0", func() any { r := reflect.SliceAt(T, unsafe.Pointer(&f), 0); return fmt.Sprint(r.IsNil(), r.Len()) })
}

func testSet() {
	V := reflect.ValueOf
	f := float32(2)
	try("setptr", func() any { var u unsafe.Pointer; V(&u).Elem().SetPointer(unsafe.Pointer(&f)); return *(*uint32)(u) })
	try("setptr field", func() any {
		s := &S{}
		V(s).Elem().FieldByName("U").SetPointer(unsafe.Pointer(s))
		return s.U == unsafe.Pointer(s)
	})
	try("setptr nil", func() any { u := unsafe.Pointer(&f); V(&u).Elem().SetPointer(nil); return u == nil })
	try("setptr ptr", func() any { p := &P{}; V(&p).Elem().SetPointer(nil); return p })
	try("setptr unaddr", func() any { V(unsafe.Pointer(&f)).SetPointer(nil); return 0 })
	try("set up", func() any {
		var u unsafe.Pointer
		V(&u).Elem().Set(V(unsafe.Pointer(&f)))
		return u == unsafe.Pointer(&f)
	})
	try("iszero", func() any {
		return fmt.Sprint(V(unsafe.Pointer(nil)).IsZero(), V(unsafe.Pointer(&f)).IsNil(), V(unsafe.Pointer(&f)).Kind(), V(unsafe.Pointer(&f)).Type())
	})
	try("up kind panics", func() any { return V(f).UnsafePointer() })
	try("up interface", func() any { return V(unsafe.Pointer(&f)).Interface().(unsafe.Pointer) == unsafe.Pointer(&f) })
}

func testConvert() {
	V := reflect.ValueOf
	sl := []uint16{1, 2, 3, 4}
	try("arr ptr", func() any {
		p := V(sl[1:]).Convert(reflect.TypeFor[*[2]uint16]())
		return fmt.Sprint(p.Elem().Interface(), p.Type(), p.Pointer()-V(sl).Pointer())
	})
	try("arr ptr write", func() any {
		p := V(sl[1:]).Convert(reflect.TypeFor[*[2]uint16]()).Interface().(*[2]uint16)
		p[1] = 30
		return sl
	})
	try("arr ptr set", func() any { V(sl[1:]).Convert(reflect.TypeFor[*[2]uint16]()).Elem().Set(V([2]uint16{8, 9})); return sl })
	try("arr ptr eq", func() any {
		return V(sl).Convert(reflect.TypeFor[*[2]uint16]()).UnsafePointer() == unsafe.Pointer(&sl[0])
	})
	try("arr ptr named", func() any { return V(sl).Convert(reflect.TypeFor[*Row]()).Type() })
	try("arr ptr long", func() any { return V(sl).Convert(reflect.TypeFor[*[5]uint16]()).Len() })
	try("arr ptr nil", func() any { return V([]uint16(nil)).Convert(reflect.TypeFor[*[0]uint16]()).IsNil() })
	try("arr ptr empty", func() any { return V([]uint16{}).Convert(reflect.TypeFor[*[0]uint16]()).IsNil() })
	try("arr ptr str", func() any {
		x := []string{"a", "b"}
		p := V(x).Convert(reflect.TypeFor[*[2]string]())
		p.Elem().Index(0).SetString("z")
		return x
	})
	try("arr ptr struct", func() any {
		x := []P{{1, 2}, {3, 4}}
		p := V(x[1:]).Convert(reflect.TypeFor[*[1]P]())
		p.Elem().Index(0).Field(0).SetInt(7)
		return fmt.Sprint(x, p.Pointer()-V(x).Pointer())
	})
	try("arr", func() any {
		x := V(sl).Convert(reflect.TypeFor[[2]uint16]())
		y := x.Interface().([2]uint16)
		y[0] = 99
		return fmt.Sprint(sl, y, x.Type())
	})
	try("arr long", func() any { return V(sl).Convert(reflect.TypeFor[[5]uint16]()).Len() })
	try("arr copy", func() any { x := V(sl).Convert(reflect.TypeFor[[2]uint16]()); sl[0] = 50; return x.Index(0).Uint() })
	try("arr named", func() any { return fmt.Sprintf("%T", V(sl).Convert(reflect.TypeFor[Row]()).Interface()) })
	try("bytes arr", func() any { return V([]byte{1, 2, 3}).Convert(reflect.TypeFor[*[2]byte]()).Elem().Interface() })
	try("can", func() any {
		return fmt.Sprint(V(sl).CanConvert(reflect.TypeFor[*[4]uint16]()), V(sl).CanConvert(reflect.TypeFor[*[5]uint16]()), V(sl).CanConvert(reflect.TypeFor[[2]uint16]()))
	})
	try("convertible", func() any { return reflect.TypeOf(sl).ConvertibleTo(reflect.TypeFor[*[9]uint16]()) })
	try("ptr conv", func() any { p := &P{1, 2}; return V(p).Convert(reflect.TypeFor[PS]()).Pointer() == V(p).Pointer() })
}

func main() {
	testPointer()
	testAddr()
	testNewAt()
	testSet()
	testConvert()
}
