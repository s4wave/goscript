package main

import (
	"fmt"
	"reflect"
	"unsafe"
)

type S struct{ N int }

func (s *S) Name() string {
	if s == nil {
		return "nil S"
	}
	return "S"
}

type Namer interface{ Name() string }
type PS *S
type Slice []int
type M map[string]int
type F func()
type C chan int
type UP unsafe.Pointer
type Celsius float64
type NS []int

func (n NS) Name() string { return fmt.Sprint("NS", len(n)) }

type G[T any] struct{ v T }

func (g *G[T]) Name() string { return "G" }
func (g G[T]) Any() any      { return g.v }

func box[T any](v T) any  { return v }
func box2[T any](v T) any { return box(v) }
func zero[T any]() any {
	var v T
	return v
}
func desc(name string, v any) {
	if v == nil {
		println(name, "untyped nil")
		return
	}
	t := reflect.TypeOf(v)
	rv := reflect.ValueOf(v)
	isNil := false
	switch t.Kind() {
	case reflect.Pointer, reflect.Slice, reflect.Map, reflect.Func, reflect.Chan, reflect.UnsafePointer:
		isNil = rv.IsNil()
	}
	println(name, t.String(), t.Kind().String(), isNil)
}
func sw(v any) string {
	switch v.(type) {
	case nil:
		return "nil"
	case *S:
		return "*S"
	case []int:
		return "[]int"
	case map[string]int:
		return "map"
	case func():
		return "func"
	case chan int:
		return "chan"
	case unsafe.Pointer:
		return "unsafe.Pointer"
	case *int:
		return "*int"
	case UP:
		return "UP"
	case Slice:
		return "Slice"
	case M:
		return "M"
	case F:
		return "F"
	case C:
		return "C"
	case PS:
		return "PS"
	case error:
		return "error"
	}
	return "other"
}
func is[T any](v any) bool { _, ok := v.(T); return ok }
func check[T any](name string, v T) {
	desc(name, box(v))
	desc(name+" twice", box2(v))
	desc(name+" zero", zero[T]())
	desc(name+" field", G[T]{v}.Any())
	println(name, sw(any(v)), sw(zero[T]()), any(v) == nil, is[T](v))
}
func callName[T Namer](v T) string { return v.Name() }
func name[T Namer](v T) string     { return any(v).(Namer).Name() + "/" + Namer(v).Name() }

var global S

func main() {
	// A nil of each type argument keeps its type in an interface.
	check[*S]("ptr", nil)
	check[*int]("ptrint", nil)
	check[[]int]("slice", nil)
	check[map[string]int]("map", nil)
	check[func()]("func", nil)
	check[chan int]("chan", nil)
	check[<-chan int]("rchan", nil)
	check[unsafe.Pointer]("up", nil)
	check[UP]("UP", nil)
	check[PS]("PS", nil)
	check[*G[int]]("G", nil)
	check[**S]("pp", nil)
	check[error]("error", nil)
	check[any]("any", nil)

	// So do other values, and zero values of their types.
	check[*S]("ptrv", &S{1})
	x := 5
	check[*int]("ptrintv", &x)
	check[unsafe.Pointer]("upv", unsafe.Pointer(&x))
	check[UP]("UPv", UP(unsafe.Pointer(&x)))
	check("complex64", complex64(1))
	check("rune", 'x')
	check("celsius", Celsius(2))
	check("array", [2]int{1})
	check("struct", struct{ X int }{3})
	check("named struct", S{3})
	check[*NS]("ptr methods", nil)
	ns := NS{1}
	check("slice methods", ns)
	check("ptr methods value", &ns)

	// Methods with a pointer receiver run on nil pointers.
	println(any((*G[int])(nil)).(Namer).Name(), callName[*S](nil), callName[*G[int]](nil), callName(&S{}), callName(&global))
	println(name[*S](nil), name[*G[int]](nil), name(ns))
	println(box(ns).(Namer).Name(), box(&ns).(Namer).Name(), box[NS](nil).(Namer).Name())
	println(fmt.Sprintf("%T %T %v", box[*S](nil), box[unsafe.Pointer](nil), box[*S](nil)))

	// Named types of nils are told from their underlying types.
	println(sw(box[Slice](nil)), sw(box[M](nil)), sw(box[F](nil)), sw(box[C](nil)))
}
