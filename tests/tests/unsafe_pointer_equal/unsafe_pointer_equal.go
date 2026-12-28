package main

import (
	"fmt"
	"unsafe"
)

type S struct {
	A int32
	N string
	B [6]byte
	L []uint16
	R [2][2]float32
	E []string
}
type P struct{ X, Y int32 }

type hold struct {
	p unsafe.Pointer
	n int
}

// try prints what f returns under a name.
func try(name string, f func() any) {
	fmt.Println(name, f())
}

func main() {
	s := &S{}
	a := [2]uint32{}
	i := 5
	pi := &i
	var nilp unsafe.Pointer
	f := func() int { return 1 }
	m := map[int]int{}
	c := make(chan int)
	ps := []unsafe.Pointer{unsafe.Pointer(s), unsafe.Pointer(&s.A), unsafe.Pointer(&s.N), unsafe.Pointer(&a), unsafe.Pointer(&a[0]), unsafe.Pointer(&a[1]), unsafe.Pointer(&i), unsafe.Pointer(pi), unsafe.Pointer(&pi), nilp, nil, *(*unsafe.Pointer)(unsafe.Pointer(&m)), unsafe.Pointer(&m), unsafe.Pointer(&c), unsafe.Pointer(&f), unsafe.Pointer(&s.B), unsafe.Pointer(&s.B[0]), unsafe.Add(unsafe.Pointer(&s.B), 1), unsafe.Pointer(&s.B[1])}
	for x, p := range ps {
		r := ""
		for y, q := range ps {
			if (p == q) == (p != q) {
				r += "!"
			}
			if p == q {
				r += fmt.Sprint(" ", y)
			}
		}
		fmt.Println("eq", x, r)
	}
	x, y, z := hold{unsafe.Pointer(s), 1}, hold{unsafe.Pointer(&s.A), 1}, hold{unsafe.Pointer(&s.N), 1}
	fmt.Println(x == y, x == z, x == hold{}, z != y)
	fmt.Println("first field eq", func() any { s := &S{}; return unsafe.Pointer(s) == unsafe.Pointer(&s.A) }())
	fmt.Println("first elem eq", func() any { a := [2]uint32{}; return unsafe.Pointer(&a) == unsafe.Pointer(&a[0]) }())
	try("first elem eq row", func() any {
		a := [2][2]uint32{}
		return unsafe.Pointer(&a) == unsafe.Pointer(&a[0][0]) && unsafe.Pointer(&a[1]) == unsafe.Pointer(&a[1][0])
	})
	fmt.Println("first elem struct eq", func() any { a := []P{{}}; return unsafe.Pointer(&a[0]) == unsafe.Pointer(&a[0].X) }())
	fmt.Println("first ne", func() any { s := &S{}; return unsafe.Pointer(s) == unsafe.Pointer(&s.N) }())
}
