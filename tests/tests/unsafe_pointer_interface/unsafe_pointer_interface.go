package main

import (
	"fmt"
	"reflect"
	"unsafe"
)

type S struct{ N int }

type UP unsafe.Pointer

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
	case *int:
		return "*int"
	case unsafe.Pointer:
		return "unsafe.Pointer"
	case UP:
		return "UP"
	}
	return "other"
}

func main() {
	x := 5
	var up unsafe.Pointer
	var a any = up
	desc("any up", a)
	desc("any nil up", any(unsafe.Pointer(nil)))
	println(a == nil, a == any(unsafe.Pointer(nil)), a == any((*int)(nil)), sw(a))
	p, ok := a.(unsafe.Pointer)
	println(p == nil, ok)
	_, ok = a.(*int)
	println(ok)
	var b any = unsafe.Pointer(&x)
	desc("any up x", b)
	println(b == any(unsafe.Pointer(&x)), b == any(&x), b == a, sw(b))
	q := b.(unsafe.Pointer)
	println(*(*int)(q))
	_, ok = b.(*int)
	println("as *int", ok)
	st := &S{7}
	var c any = unsafe.Pointer(st)
	desc("any up st", c)
	cp := c.(unsafe.Pointer)
	println((*S)(cp) == st, c == any(st), sw(any(st)), sw(c))
	desc("st after", any(st))
	m := map[any]int{a: 1, b: 2, c: 3}
	println(m[unsafe.Pointer(nil)], m[unsafe.Pointer(&x)], m[unsafe.Pointer(st)], m[st], len(m))
	println(fmt.Sprintf("%T %v %p", a, a, a))
	println(fmt.Sprint(a))
	rv := reflect.ValueOf(a)
	println(rv.Pointer() == 0, rv.UnsafePointer() == nil, rv.IsZero())
	iface := []any{unsafe.Pointer(nil), up}
	desc("elem", iface[0])
	println(reflect.DeepEqual(iface[0], iface[1]))

	// A named type and reflection keep the type too.
	desc("named", UP(&x))
	println(sw(UP(nil)), any(UP(nil)) == any(up))
	field := struct{ P unsafe.Pointer }{unsafe.Pointer(&x)}
	pi := reflect.ValueOf(field).Field(0).Interface()
	desc("field", pi)
	println(pi.(unsafe.Pointer) == unsafe.Pointer(&x), sw(reflect.ValueOf(&x).UnsafePointer()))
	println(reflect.TypeFor[unsafe.Pointer]().String(), reflect.TypeFor[UP]().String())
}
