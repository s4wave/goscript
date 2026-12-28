// Reflection reports which types are assignable, convertible and comparable and
// implement interfaces, and converts values, as Go does.
package main

import (
	"bytes"
	"fmt"
	"io"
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

func types() []reflect.Type {
	return []reflect.Type{
		T[bool](), T[int](), T[int8](), T[int64](), T[uint](), T[uint8](), T[uint64](), T[uintptr](), T[float32](), T[float64](),
		T[complex64](), T[complex128](), T[string](), T[MyInt](), T[MyInt2](), T[MyStr](), T[[]byte](), T[MyBytes](), T[[]rune](), T[MyRunes](),
		T[[]MyB](), T[MyBs](), T[[]int](), T[[2]int](), T[[3]int](), T[MyArr](), T[*[2]int](), T[*MyArr](), T[map[string]int](), T[MyMap](),
		T[func(int) string](), T[MyFn](), T[func(int)](), T[chan int](), T[<-chan int](), T[chan<- int](), T[MyCh](), T[*P](), T[**P](), T[MyPP](), T[*Q](),
		T[P](), T[Q](), T[PT](), T[struct{ X, Y int32 }](), T[any](), T[error](), T[fmt.Stringer](), T[IfA](), T[IfB](), T[IfU](), T[MyErr](), T[*MyErr](),
		T[G[int]](), T[G[int8]](), T[G[string]](), T[*G[int]](), T[unsafe.Pointer](), T[[]any](), T[[]error](), T[Unexp](), T[NC](), T[NCB](), T[Emb](), T[*Emb](),
		reflect.TypeFor[time.Duration](), reflect.TypeFor[time.Time](), reflect.TypeFor[*bytes.Buffer](), reflect.TypeFor[io.Reader](), reflect.TypeFor[io.ReadWriter](), T[[0]int](), T[[2]any](), T[[2]func()](), T[interface{ M() }](),
	}
}

func testTypes() {
	ts := types()
	for _, a := range ts {
		s := fmt.Sprint(a, " cmp=", a.Comparable(), " kind=", a.Kind(), " name=", a.Name(), " nm=", a.NumMethod(), " pp=", a.PkgPath() != "")
		as, cv, im := "", "", ""
		for i, b := range ts {
			if a.AssignableTo(b) {
				as += fmt.Sprint(i, ",")
			}
			if a.ConvertibleTo(b) {
				cv += fmt.Sprint(i, ",")
			}
			if b.Kind() == reflect.Interface && a.Implements(b) {
				im += fmt.Sprint(i, ",")
			}
		}
		fmt.Println("T", s)
		fmt.Println("A", a, as)
		fmt.Println("C", a, cv)
		fmt.Println("I", a, im)
	}
	try("impl nil", func() any { return T[int]().Implements(nil) })
	try("impl non", func() any { return T[int]().Implements(T[int]()) })
	try("assign nil", func() any { return T[int]().AssignableTo(nil) })
	try("conv nil", func() any { return T[int]().ConvertibleTo(nil) })
}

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

func testConvert() {
	for i, v := range values() {
		if !v.IsValid() {
			continue
		}
		for _, ty := range types() {
			if k := ty.Kind(); k == reflect.Func || k == reflect.Chan || k == reflect.UnsafePointer || k == reflect.Pointer {
				if v.CanConvert(ty) {
					try(fmt.Sprint("cv ", i, v.Type(), "->", ty), func() any { r := v.Convert(ty); return fmt.Sprint(r.Type(), r.IsNil(), r.CanSet(), r.CanAddr()) })
				}
				continue
			}
			if !v.CanConvert(ty) {
				if i%24 == 1 {
					try(fmt.Sprint("cv ", i, v.Type(), "->", ty), func() any { return v.Convert(ty) })
				}
				continue
			}
			try(fmt.Sprint("cv ", i, v.Type(), "->", ty), func() any {
				r := v.Convert(ty)
				x := r.Interface()
				if e, ok := x.(*P); ok {
					return e
				}
				if r.Kind() == reflect.Interface && r.Elem().Kind() == reflect.Pointer || r.Kind() == reflect.Interface && r.Elem().Kind() == reflect.Chan || r.Kind() == reflect.Interface && r.Elem().Kind() >= reflect.Func && r.Elem().Kind() != reflect.String && r.Elem().Kind() != reflect.Struct && r.Elem().Kind() != reflect.Slice && r.Elem().Kind() != reflect.Map {
					return r.Type()
				}
				return fmt.Sprintf("%s %T %v %v %v", r.Type(), x, x, r.CanSet(), r.CanAddr())
			})
		}
	}
	try("conv slice short", func() any { return V([]int{1}).CanConvert(T[[2]int]()) })
	try("conv slice short2", func() any { return V([]int{1}).Convert(T[[2]int]()) })
	try("conv slice share", func() any { a := []int{1, 2, 3}; V(a).Convert(T[*[2]int]()).Elem().Index(0).SetInt(9); return a })
	try("conv bytes copy", func() any { a := []byte("ab"); s := V(a).Convert(T[string]()); a[0] = 'z'; return s })
	try("conv struct copy", func() any { a := P{1, 2}; v := V(&a).Elem().Convert(T[PT]()); a.X = 9; return v })
	try("conv unexp", func() any { return V(Unexp{a: 1}).Field(0).Convert(T[int64]()).CanInterface() })
	try("conv big", func() any { return V(1 << 40).Convert(T[int32]()) })
	try("conv neg", func() any { return V(-1).Convert(T[uint64]()) })
	try("conv neg8", func() any { return V(-1).Convert(T[uint8]()) })
	try("conv f", func() any { return V(1e20).Convert(T[float32]()) })
	try("conv str rune", func() any { return V(int64(1 << 40)).Convert(T[string]()) })
	try("conv iface", func() any {
		var e error = MyErr{"x"}
		r := V(&e).Elem().Convert(T[any]())
		return fmt.Sprint(r.Type(), r.Elem().Type())
	})
	try("conv iface2", func() any {
		r := V(MyErr{"x"}).Convert(T[error]())
		return fmt.Sprint(r.Type(), r.Kind(), r.Elem().Type(), r.NumMethod())
	})
	try("conv nil iface", func() any { var e error; r := V(&e).Elem().Convert(T[any]()); return fmt.Sprint(r.Type(), r.IsNil()) })
	try("conv method", func() any { return V(MyStr("a")).Convert(T[fmt.Stringer]()).Interface().(fmt.Stringer).String() })
	try("conv nan", func() any { return V(math.NaN()).Convert(T[float32]()) })
}

func main() {
	testTypes()
	testConvert()
}
