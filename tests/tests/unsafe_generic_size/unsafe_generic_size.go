package main

import (
	"fmt"
	"unsafe"
)

type P struct{ X, Y int32 }
type In[T any] struct {
	p byte
	q T
}
type G[T any] struct {
	A T
	In[T]
	B [3]T
	S []T
	*P
	z struct {
		u byte
		v T
	}
}
type Two[K comparable, V any] struct {
	k K
	v V
	m map[K]V
}

func (g *G[T]) sizes() string {
	return fmt.Sprint(unsafe.Sizeof(*g), unsafe.Alignof(g.A), unsafe.Offsetof(g.S), unsafe.Offsetof(g.q), unsafe.Offsetof(g.In), unsafe.Offsetof(g.In.q), unsafe.Offsetof(g.B), unsafe.Offsetof(g.z), unsafe.Offsetof(g.z.v), unsafe.Offsetof(g.A), unsafe.Sizeof(g.B[0]), unsafe.Sizeof(g), unsafe.Sizeof(g.P.X))
}
func size[T any]() uintptr  { var z T; return unsafe.Sizeof(z) }
func align[T any]() uintptr { var z T; return unsafe.Alignof(z) }
func arr[T any]() uintptr   { var z [3]T; return unsafe.Sizeof(z) }
func ga[T any]() uintptr    { var z G[T]; return unsafe.Sizeof(z) }
func sl[T any]() uintptr    { return unsafe.Sizeof([]T{}) }
func st[T any]() uintptr {
	type loc struct {
		a byte
		b T
		c byte
	}
	return unsafe.Sizeof(loc{}) + 1000*unsafe.Offsetof(loc{}.c)
}
func two[K comparable, V any]() string {
	var t Two[K, V]
	return fmt.Sprint(unsafe.Sizeof(t), unsafe.Offsetof(t.v), unsafe.Offsetof(t.m), unsafe.Alignof(t.v))
}
func boom[T any]() T         { panic("evaluated") }
func noeval[T any]() uintptr { return unsafe.Sizeof(boom[T]()) }
func all[T any](name string) {
	f := func() uintptr { var z T; return unsafe.Sizeof(z) }
	fmt.Println(name, size[T](), align[T](), arr[T](), ga[T](), sl[T](), st[T](), noeval[T](), (&G[T]{}).sizes(), f(), two[string, T](), two[int8, T]())
}
func sum[T uint8 | uint16 | float64 | int | int64](s []T) (t T) {
	p := unsafe.Pointer(unsafe.SliceData(s))
	for i := range s {
		t += *(*T)(unsafe.Add(p, uintptr(i)*unsafe.Sizeof(t)))
	}
	return t
}
func field[T any](g *G[T]) T {
	return *(*T)(unsafe.Add(unsafe.Pointer(g), unsafe.Offsetof(g.B)+unsafe.Sizeof(g.A)))
}

type num interface{ ~int32 | ~uint64 }

func bits[T num](v T) int { return int(unsafe.Sizeof(v) * 8) }
func shift[T num](v T) T  { return v >> (unsafe.Sizeof(v)*8 - 1) }

func view[T any](p unsafe.Pointer) string {
	type loc struct {
		a byte
		b T
		c byte
	}
	v := (*loc)(p)
	c := *v
	q := (*[2]loc)(p)
	return fmt.Sprintf("%v %v %+v %v", v.a, v.b, c, q[1].b)
}
func back[T any](v T) string {
	type loc struct {
		a T
		b [2]T
	}
	x := &loc{a: v, b: [2]T{v, v}}
	d := uintptr(unsafe.Pointer(&x.b[1])) - uintptr(unsafe.Pointer(x))
	return fmt.Sprint(d, *(*T)(unsafe.Add(unsafe.Pointer(x), unsafe.Sizeof(v))))
}

func main() {
	all[uint8]("uint8")
	all[uint16]("uint16")
	all[int32]("int32")
	all[int]("int")
	all[string]("string")
	all[P]("P")
	all[*P]("*P")
	all[any]("any")
	all[error]("error")
	all[bool]("bool")
	all[complex64]("c64")
	all[complex128]("c128")
	all[[5]uint16]("arr")
	all[struct{}]("empty")
	all[[0]int64]("zero")
	all[In[uint16]]("In")
	all[struct {
		a byte
		b int64
	}]("anon")
	all[func()]("func")
	all[chan int]("chan")
	all[map[int]int]("map")
	all[[]byte]("slice")
	fmt.Println(sum([]uint8{1, 2}), sum([]uint16{1, 2, 3}), sum([]float64{1, 2, 3}), sum([]int{4, 5}), sum([]int64{4, 5}))
	fmt.Println(field(&G[uint16]{B: [3]uint16{1, 2, 3}}), field(&G[string]{B: [3]string{"a", "b"}}))
	fmt.Println(bits(int32(1)), bits(uint64(1)), shift(int32(-5)), shift(uint64(1<<63)))

	b := [24]uint32{0x04030201, 0x08070605, 0x0c0b0a09, 0x01010101}
	for range 2 {
		fmt.Println(view[uint8](unsafe.Pointer(&b)))
		fmt.Println(view[uint16](unsafe.Pointer(&b)))
		fmt.Println(view[int32](unsafe.Pointer(&b)))
		fmt.Println(back(uint8(1)), back(uint16(2)), back("a"), back(3))
	}
}
