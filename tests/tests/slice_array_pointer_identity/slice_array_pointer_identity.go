package main

import (
	"fmt"
	"unsafe"
)

// try prints what f returns under a name.
func try(name string, f func() any) {
	fmt.Println(name, f())
}

type P struct{ X, Y int32 }

func at(p unsafe.Pointer) uintptr { return uintptr(p) }

func conv[T any](s []T) *[2]T { return (*[2]T)(s) }
func main() {
	s := []uint16{1, 2, 3, 4}
	b := []byte{1, 2, 3}
	ss := []string{"a", "b", "c"}
	ps := []P{{1, 2}, {3, 4}}
	try("nil", func() any { var n []uint16; return (*[0]uint16)(n) == nil })
	try("empty", func() any { return (*[0]uint16)([]uint16{}) != nil })
	try("addr", func() any { return unsafe.Pointer((*[2]uint16)(s[1:])) == unsafe.Pointer(&s[1]) })
	try("addr b", func() any { return at(unsafe.Pointer((*[2]byte)(b[1:]))) - at(unsafe.Pointer(&b[0])) })
	try("addr s", func() any { return at(unsafe.Pointer((*[2]string)(ss[1:]))) - at(unsafe.Pointer(&ss[0])) })
	try("addr p", func() any { return at(unsafe.Pointer(&(*[1]P)(ps[1:])[0].Y)) - at(unsafe.Pointer(&ps[0])) })
	try("eq", func() any { return (*[2]uint16)(s) == (*[2]uint16)(s) })
	try("ne", func() any { return (*[2]uint16)(s) == (*[2]uint16)(s[1:]) })
	try("eq gen", func() any { return conv(ss) == (*[2]string)(ss) })
	try("eq iface", func() any { var a, b any = (*[2]uint16)(s), (*[2]uint16)(s); return a == b })
	try("eq key", func() any { m := map[*[2]uint16]int{(*[2]uint16)(s): 1}; return m[(*[2]uint16)(s)] })
	try("cast", func() any { return *(*uint32)(unsafe.Pointer((*[2]uint16)(s[2:]))) })
	try("elem", func() any { return &(*[2]uint16)(s[1:])[1] == &s[2] })
	try("slice", func() any {
		p := (*[2]uint16)(s[1:])
		q := p[:]
		q[0] = 20
		return fmt.Sprint(s, len(q), cap(q), &q[0] == &s[1])
	})

	// The slice type can be a type parameter too.
	named := Shorts{1, 2, 3, 4}
	arr, ptr := convSlice(named)
	fmt.Println("param", arr, *ptr, named, unsafe.Pointer(ptr) == unsafe.Pointer(&named[2]))
	raw := []byte{1, 2, 3, 4}
	arrB, ptrB := convSlice(raw)
	fmt.Println("param b", arrB, *ptrB, raw, unsafe.Pointer(ptrB) == unsafe.Pointer(&raw[2]))
}

type Shorts []uint16

// convSlice converts a slice of any type to an array and an array pointer.
func convSlice[S ~[]E, E any](s S) ([2]E, *[1]E) {
	arr := [2]E(s[1:])
	ptr := (*[1]E)(s[2:])
	arr[0] = s[0]
	ptr[0] = s[1]
	return arr, ptr
}
