package main

import (
	"fmt"
	"reflect"
	"unsafe"
)

type S struct{ N int }

type UP unsafe.Pointer

type words struct {
	_         [0]any
	tag, data unsafe.Pointer
}

func header(x any) words {
	return *(*words)(unsafe.Pointer(&x))
}

func unpack(w words) (v any) {
	*(*words)(unsafe.Pointer(&v)) = w
	return
}

type fields struct {
	n     int
	value any
	m     map[string]string
	s     []int
}

func word(p unsafe.Pointer, offset uintptr) unsafe.Pointer {
	return *(*unsafe.Pointer)(unsafe.Add(p, offset))
}

func headerWords() {
	f := new(fields)
	p := unsafe.Pointer(f)
	a, b, c := unsafe.Offsetof(f.value), unsafe.Offsetof(f.m), unsafe.Offsetof(f.s)
	println("zero words", word(p, a) == nil, word(p, b) == nil, word(p, c) == nil)
	f.value, f.m, f.s = (*int)(nil), make(map[string]string), []int{8}
	println("words", word(p, a) != nil, word(p, b) != nil, word(p, c) == unsafe.Pointer(&f.s[0]))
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
	headerWords()
	zero, first, second := header(nil), header(int32(3)), header(int32(4))
	println("types", zero.tag == nil, zero.data == nil, first.tag != nil, first.tag == second.tag, first.tag == header(uint32(3)).tag)
	println("round trip", unpack(first).(int32), unpack(second).(int32), unpack(zero) == nil)
	println("typed nil", header((*S)(nil)).tag != nil, header((*S)(nil)).data == nil)
	// Pointer data occupies the interface's second word directly.
	stored := &S{N: 3}
	h := header(stored)
	(*S)(h.data).N++
	println("struct pointer", h.data == unsafe.Pointer(stored), unpack(h).(*S) == stored, stored.N)
	x := 5
	number := header(&x)
	println("int pointer", number.data == unsafe.Pointer(&x), unpack(number).(*int) == &x)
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
