package main

import (
	"fmt"
	"unsafe"
)

// view reads p as an unnamed struct that depends on a type argument.
func view[T any](p unsafe.Pointer) string {
	v := *(*struct {
		a T
		b [2]T
		c struct{ d T }
	})(p)
	w := v
	w.b[0] = w.b[1]
	w.c.d = w.a
	return fmt.Sprint(v, w)
}

type named struct{ x, y uint16 }

// try prints what f returns under a name.
func try(name string, f func() any) {
	fmt.Println(name, f())
}

func main() {
	fmt.Println("anon view", func() any { x := uint32(0x00020001); return *(*struct{ a, b uint16 })(unsafe.Pointer(&x)) }())
	fmt.Println("anon view field", func() any { x := uint32(0x00020001); return (*struct{ a, b uint16 })(unsafe.Pointer(&x)).b }())
	try("anon view copy", func() any {
		x := uint32(0x00020001)
		p := (*struct{ a, b uint16 })(unsafe.Pointer(&x))
		y := *p
		y.a = 7
		return fmt.Sprint(*p, y, x)
	})
	try("anon view assign", func() any {
		x := uint32(0)
		*(*struct{ a, b uint16 })(unsafe.Pointer(&x)) = struct{ a, b uint16 }{1, 2}
		return x
	})
	fmt.Println("anon view nested", func() any {
		x := uint64(0x0004000300020001)
		return *(*struct {
			a uint16
			b struct{ c, d uint16 }
			e [1]uint16
		})(unsafe.Pointer(&x))
	}())
	try("anon self", func() any {
		x := struct{ a, b uint16 }{1, 2}
		y := *(*struct{ a, b uint16 })(unsafe.Pointer(&x))
		y.a = 5
		return fmt.Sprint(x, y)
	})
	fmt.Println("anon arr", func() any { x := [2]uint32{1, 2}; return *(*[2]struct{ a, b uint16 })(unsafe.Pointer(&x)) }())
	x := [4]uint32{0x00020001, 0x00040003, 0x00060005, 0x00080007}
	fmt.Println(view[uint16](unsafe.Pointer(&x)), view[int8](unsafe.Pointer(&x)))

	// Copies share neither the structs nor the arrays of a view.
	p := (*struct {
		n named
		s [2]named
		u struct{ v, w uint16 }
	})(unsafe.Pointer(&x))
	c := *p
	c.n.x, c.s[1].y, c.u.v = 10, 11, 12
	fmt.Println(*p, c, x)
	p.n.x, p.s[1].y, p.u.v = 20, 21, 22
	fmt.Println(*p, c, x)
	fmt.Println(c == *p, *p == *p)
}
