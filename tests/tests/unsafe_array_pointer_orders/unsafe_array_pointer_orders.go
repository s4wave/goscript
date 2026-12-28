package main

import (
	"fmt"
	"reflect"
	"unsafe"
)

type S struct {
	A uint8
	B [6]uint16
	C []uint16
	D [3]struct{ X, Y int32 }
}
type NS []uint16
type NA [2]uint16
type PA *[2]uint16
type G[T any] struct {
	H T
	V []T
	W [4]T
}

func u(p unsafe.Pointer) uintptr { return uintptr(p) }

func gen[S ~[]E, E any](s S) (*[2]E, unsafe.Pointer) {
	return (*[2]E)(s[1:]), unsafe.Pointer(&s[1])
}
func genA[S ~[]E, E any](s S) ([2]E, *[1]E, [0]E) {
	x := [2]E(s[1:])
	y := (*[1]E)(s[2:])
	x[0] = s[0]
	y[0] = s[1]
	return x, y, [0]E(s)
}
func genB[S []byte](s S) ([2]byte, *[1]byte) { return [2]byte(s[1:]), (*[1]byte)(s[2:]) }

func genR[T any](g *G[T]) uintptr {
	return reflect.ValueOf((*[2]T)(g.W[1:])).Pointer() - reflect.ValueOf(g).Pointer()
}

func main() {
	p := func(a ...any) { fmt.Println(a...) }
	{ // element before array pointer before container
		var s S
		e := u(unsafe.Pointer(&s.B[3]))
		a := (*[2]uint16)(s.B[2:])
		w := u(unsafe.Pointer(&s.B))
		p(e-w, u(unsafe.Pointer(a))-w, w-u(unsafe.Pointer(&s)))
	}
	{ // container first
		var s S
		w := u(unsafe.Pointer(&s))
		a := (*[2]uint16)(s.B[2:4])
		p(u(unsafe.Pointer(a))-w, u(unsafe.Pointer(&a[1]))-w, reflect.ValueOf(a).Pointer()-w, reflect.ValueOf(a[1:]).Pointer()-w)
	}
	{ // array pointer first, by reflect
		var s S
		a := (*[2]uint16)(s.B[2:4])
		x := reflect.ValueOf(a).Pointer()
		p(x-reflect.ValueOf(&s).Pointer(), x-u(unsafe.Pointer(&s.B[0])))
		n := (*NA)(s.B[2:4])
		n[1] = 9
		p(s.B, *a, unsafe.Pointer(n) == unsafe.Pointer(a), PA(a) == PA((*[2]uint16)(s.B[2:4])))
		*a = [2]uint16{4, 5}
		p(s.B, n[0], len(a[:]), cap(a[:1]))
	}
	{ // structs
		var s S
		a := (*[2]struct{ X, Y int32 })(s.D[1:])
		y := u(unsafe.Pointer(&a[1].Y))
		a[1].Y = 7
		p(y-u(unsafe.Pointer(&s)), y-u(unsafe.Pointer(a)), s.D, *(*int32)(unsafe.Add(unsafe.Pointer(&s), y-u(unsafe.Pointer(&s)))))
		p(reflect.ValueOf(a).Elem().Index(1).Field(1).UnsafeAddr() == y, reflect.ValueOf(s.D[1:]).Pointer()-reflect.ValueOf(&s).Pointer())
	}
	{ // named, generic
		s := NS{1, 2, 3, 4}
		a, q := gen(s)
		p(unsafe.Pointer(a) == q, u(q)-u(unsafe.Pointer(unsafe.SliceData(s))), *a)
		b, q2 := gen([]string{"a", "b", "c"})
		p(unsafe.Pointer(b) == q2, *b, reflect.ValueOf(b).Pointer() == u(q2))
		p(genR(&G[int8]{}), genR(&G[string]{}), genR(&G[struct{ A int64 }]{}), genR(&G[*int]{}))
	}
	{
		s := NS{1, 2, 3, 4}
		a, b, c := genA(s)
		p(a, *b, c, s, unsafe.Pointer(b) == unsafe.Pointer(&s[2]))
		s2 := []byte{1, 2, 3, 4}
		a2, b2, c2 := genA(s2)
		p(a2, *b2, c2, s2, unsafe.Pointer(b2) == unsafe.Pointer(&s2[2]))
		fmt.Printf("%T %T %x\n", a2, b2, a2)
		a3, b3 := genB(s2)
		b3[0] = 9
		p(a3, *b3, s2)
		s4 := []struct{ A int }{{1}, {2}, {3}}
		a4, b4, _ := genA(s4)
		a4[1].A = 50
		p(a4, *b4, s4)
	}
	{ // byte windows of a bigger view
		x := [3]uint32{0x04030201, 0x08070605, 0x0c0b0a09}
		bs := unsafe.Slice((*byte)(unsafe.Pointer(&x[0])), 12)
		a := (*[4]byte)(bs[6:])
		p(*a, u(unsafe.Pointer(a))-u(unsafe.Pointer(&x)), reflect.ValueOf(a).Pointer()-u(unsafe.Pointer(&x[1])))
		a[0] = 0xff
		p(x[1], reflect.ValueOf(bs[6:]).Pointer() == reflect.ValueOf(a).Pointer())
		h := unsafe.Slice((*uint16)(unsafe.Pointer(&bs[2])), 3)
		p(h, u(unsafe.Pointer((*[2]uint16)(h[1:])))-u(unsafe.Pointer(&x)))
	}
	{ // through interface, map, chan, closure
		s := []int64{1, 2, 3, 4}
		var i any = (*[2]int64)(s[2:])
		m := map[string]any{"k": i}
		p(reflect.ValueOf(m["k"]).Pointer()-reflect.ValueOf(s).Pointer(), reflect.ValueOf(m).MapIndex(reflect.ValueOf("k")).Elem().Pointer()-reflect.ValueOf(&s[0]).Pointer())
		v := reflect.ValueOf(s).Slice(1, 3)
		c := v.Convert(reflect.TypeOf((*[2]int64)(nil)))
		p(c.Pointer()-reflect.ValueOf(s).Pointer(), c.Interface() == any((*[2]int64)(s[1:])))
		c.Elem().Index(0).SetInt(77)
		p(s)
		q := reflect.NewAt(reflect.TypeOf([2]int64{}), unsafe.Pointer(&s[1]))
		p(q.Elem().Interface(), q.Pointer() == c.Pointer())
		q.Elem().Index(1).SetInt(5)
		p(s)
		var nn []int64
		p((*[0]int64)(nn) == nil, reflect.ValueOf((*[0]int64)(nn)).Pointer(), (*[0]int64)(s[4:]) != nil)
	}
	{ // reslice after append
		s := make([]uint16, 2, 8)
		a := (*[2]uint16)(s)
		b := u(unsafe.Pointer(&s[0]))
		s = append(s, 3, 4)
		p(u(unsafe.Pointer(a)) == b, unsafe.Pointer((*[4]uint16)(s)) == unsafe.Pointer(a), u(unsafe.Pointer(&s[3]))-b)
		s = append(s, make([]uint16, 9)...)
		p(unsafe.Pointer((*[4]uint16)(s)) == unsafe.Pointer(a))
	}
}
