package main

import "unsafe"

type inner struct {
	p uint16
	q uint32
}

type record struct {
	a    byte
	b    uint32
	c    float32
	d    uint64
	e    [3]uint16
	f    inner
	g    int
	h    bool
	name string
	list []int
	next *record
}

type box[T any] struct {
	n     int32
	value T
	last  int16
}

var calls int

func get(r *record) *record {
	calls++
	return r
}

func field(r *record, offset uintptr) unsafe.Pointer {
	return unsafe.Pointer(uintptr(unsafe.Pointer(r)) + offset)
}

func main() {
	r := &record{
		a: 1, b: 2, c: 2.5, d: 4, e: [3]uint16{5, 6, 7}, f: inner{8, 9},
		g: 10, h: true, name: "name", list: []int{1, 2},
	}
	r.next = r

	// Every field is at its offset from the pointer.
	println("a", *(*byte)(unsafe.Pointer(uintptr(unsafe.Pointer(r)) + unsafe.Offsetof(r.a))))
	println("b", *(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(r)) + unsafe.Offsetof(r.b))))
	println("c", *(*float32)(unsafe.Pointer(uintptr(unsafe.Pointer(r)) + unsafe.Offsetof(r.c))) == 2.5)
	println("c bits", *(*uint32)(field(r, unsafe.Offsetof(r.c))))
	println("d", *(*uint64)(field(r, unsafe.Offsetof(r.d))))
	println("e", (*[3]uint16)(field(r, unsafe.Offsetof(r.e)))[2])
	println("e[1]", *(*uint16)(field(r, unsafe.Offsetof(r.e)+2)))
	println("f", (*inner)(field(r, unsafe.Offsetof(r.f))).q)
	println("f.q", *(*uint32)(field(r, unsafe.Offsetof(r.f)+unsafe.Offsetof(r.f.q))))
	println("g", *(*int)(field(r, unsafe.Offsetof(r.g))))
	println("h", *(*bool)(field(r, unsafe.Offsetof(r.h))))
	println("name", *(*string)(field(r, unsafe.Offsetof(r.name))))
	println("list", len(*(*[]int)(field(r, unsafe.Offsetof(r.list)))))
	println("next", *(**record)(field(r, unsafe.Offsetof(r.next))) == r)

	// Writes go to the fields.
	*(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(get(r))) + unsafe.Offsetof(r.b))) += 75
	*(*float32)(field(r, unsafe.Offsetof(r.c))) *= 2
	*(*uint16)(field(r, unsafe.Offsetof(r.e)+4)) = 70
	*(*inner)(field(r, unsafe.Offsetof(r.f))) = inner{80, 90}
	*(*bool)(field(r, unsafe.Offsetof(r.h))) = false
	*(*string)(field(r, unsafe.Offsetof(r.name))) = "new"
	println("written", r.b, r.c == 5, r.e[2], r.f.p, r.f.q, r.h, r.name, calls)

	// Addresses of the struct and its fields agree with their offsets.
	base := unsafe.Pointer(r)
	println("field address", uintptr(unsafe.Pointer(&r.c))-uintptr(base) == unsafe.Offsetof(r.c))
	println("nested address", uintptr(unsafe.Pointer(&r.f.q))-uintptr(base) == unsafe.Offsetof(r.f)+4)
	println("element address", uintptr(unsafe.Pointer(&r.e[1]))-uintptr(base) == unsafe.Offsetof(r.e)+2)
	println("container", (*record)(unsafe.Pointer(uintptr(unsafe.Pointer(&r.c))-unsafe.Offsetof(r.c))) == r)
	println("same field", (*uint32)(field(r, unsafe.Offsetof(r.b))) == &r.b, field(r, unsafe.Offsetof(r.f)) == unsafe.Pointer(&r.f))
	println("aligned", uintptr(base)%8 == 0, unsafe.Pointer(uintptr(base)) == base)

	// Elements, variables, and generic and unnamed structs have fields as well.
	records := []record{{b: 1}, {b: 2}}
	println("element", *(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(&records[0])) + unsafe.Sizeof(records[0]) + unsafe.Offsetof(r.b))))
	var local record
	*(*int)(unsafe.Pointer(uintptr(unsafe.Pointer(&local)) + unsafe.Offsetof(local.g))) = 11
	println("variable", local.g)
	generic := &box[float64]{1, 2.5, 3}
	println("generic", *(*int16)(unsafe.Pointer(uintptr(unsafe.Pointer(generic)) + unsafe.Offsetof(generic.last))))
	unnamed := struct {
		a int8
		b float32
	}{-1, 1.5}
	println("unnamed", *(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(&unnamed)) + unsafe.Offsetof(unnamed.b))))

	var none *record
	println("nil", uintptr(unsafe.Pointer(none)))
}
