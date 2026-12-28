package main

import (
	"fmt"
	"reflect"
	"unsafe"

	"github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers/nou"
)

// try prints what f returns under a name.
func try(name string, f func() any) {
	fmt.Println(name, f())
}

func at(p unsafe.Pointer) uintptr    { return uintptr(p) }
func sd[T any](s []T) unsafe.Pointer { return unsafe.Pointer(unsafe.SliceData(s)) }
func up[T any](p *T) unsafe.Pointer  { return unsafe.Pointer(p) }

var gets = []struct {
	name string
	get  func(m *nou.Mid) unsafe.Pointer
}{
	{"row0", func(m *nou.Mid) unsafe.Pointer { return sd(m.Row(0)) }},
	{"row1", func(m *nou.Mid) unsafe.Pointer { return sd(m.Row(1)) }},
	{"rowp", func(m *nou.Mid) unsafe.Pointer { return up(m.RowP(1)) }},
	{"leafp", func(m *nou.Mid) unsafe.Pointer { return up(m.LeafP(1)) }},
	{"leafp0", func(m *nou.Mid) unsafe.Pointer { return up(m.LeafP(0)) }},
	{"emb", func(m *nou.Mid) unsafe.Pointer { return up(m.Emb()) }},
	{"elem", func(m *nou.Mid) unsafe.Pointer { return up(m.Elem(1)) }},
	{"w64", func(m *nou.Mid) unsafe.Pointer { return up(m.W64(2)) }},
	{"ws", func(m *nou.Mid) unsafe.Pointer { return sd(m.WS()) }},
	{"str", func(m *nou.Mid) unsafe.Pointer { return up(m.Str(1)) }},
	{"genp", func(m *nou.Mid) unsafe.Pointer { return up(m.GenP()) }},
	{"genrow", func(m *nou.Mid) unsafe.Pointer { return sd(m.GenRow(1)) }},
	{"anon", func(m *nou.Mid) unsafe.Pointer { return up(m.Anon()) }},
	{"num", func(m *nou.Mid) unsafe.Pointer { return up(m.Num()) }},
	{"iface row", func(m *nou.Mid) unsafe.Pointer { var r nou.Rower = m; return sd(r.Row(1)) }},
	{"iface leaf", func(m *nou.Mid) unsafe.Pointer { var r nou.Rower = m; return up(r.LeafP(1)) }},
	{"iface elem", func(m *nou.Mid) unsafe.Pointer { var r nou.Rower = m; return up(r.Elem(0)) }},
	{"reflect", func(m *nou.Mid) unsafe.Pointer { return reflect.ValueOf(m.Row(1)).UnsafePointer() }},
	{"reflect ptr", func(m *nou.Mid) unsafe.Pointer { return reflect.ValueOf(m.LeafP(1)).UnsafePointer() }},
	{"reflect call", func(m *nou.Mid) unsafe.Pointer {
		return reflect.ValueOf(m).MethodByName("Row").Call([]reflect.Value{reflect.ValueOf(1)})[0].UnsafePointer()
	}},
}

func main() {
	for _, g := range gets {
		try(g.name, func() any {
			// The part is taken before its struct, and after it.
			m := &nou.Mid{}
			a := at(g.get(m))
			first := a - at(up(m))
			m2 := &nou.Mid{}
			b := at(up(m2))
			second := at(g.get(m2)) - b

			// The struct is an element of a slice.
			s := make([]nou.Mid, 3)
			c := at(g.get(&s[2]))
			third := c - at(sd(s))
			s2 := make([]nou.Mid, 3)
			d := at(sd(s2))
			fourth := at(g.get(nou.Of(s2, 1))) - d
			s3 := make([]nou.Mid, 3)
			e := at(g.get(nou.Of(s3, 1)))
			fifth := e - at(sd(s3))
			sixth := at(g.get(nou.Of(s3, 1))) == e

			// Pointers that arithmetic makes are equal.
			m4 := &nou.Mid{}
			x := g.get(m4)
			y := unsafe.Add(unsafe.Pointer(m4), at(x)-at(up(m4)))
			return fmt.Sprint(first, second, third, fourth, fifth, sixth, x == y, y == x)
		})
	}
	try("arr first", func() any { a := &[3][4]uint16{}; p := at(sd(nou.ArrRow(a, 1))); return p - at(up(a)) })
	try("arr second", func() any { a := &[3][4]uint16{}; q := at(up(a)); return at(sd(nou.ArrRow(a, 1))) - q })
	try("arr64 first", func() any { a := &[3][4]int64{}; p := at(sd(nou.ArrRow64(a, 1))); return p - at(up(a)) })
	try("arr64 second", func() any { a := &[3][4]int64{}; q := at(up(a)); return at(sd(nou.ArrRow64(a, 1))) - q })
	try("grow", func() any {
		s := make([]nou.Mid, 1, 1)
		p := at(sd(nou.RowOf(s, 0)))
		b0 := at(sd(s))
		s = append(s, nou.Mid{})
		b1 := at(sd(s))
		q := at(sd(nou.RowOf(s, 0)))
		return fmt.Sprint(p-b0, q-b1, b0 != b1)
	})
	try("read around", func() any {
		m := &nou.Mid{N: 0x01020304}
		m.L[1].V[0] = [2]uint16{1, 2}
		m.L[1].V[1] = [2]uint16{3, 4}
		p := at(sd(m.Row(1)))
		b := at(up(m))
		return fmt.Sprint(*(*uint32)(unsafe.Pointer(b)), *(*uint16)(unsafe.Pointer(p)), *(*uint16)(unsafe.Pointer(p + 2)), *(*uint32)(unsafe.Pointer(p - 4)))
	})
	try("two parts", func() any {
		m := &nou.Mid{}
		p := at(up(m.Emb()))
		_ = at(up(m))
		return at(up(m.LeafP(0))) - p
	})
}
