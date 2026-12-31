package main

import (
	"reflect"
	"sync/atomic"
	"unsafe"
)

type point struct{ x, y uint32 }

type size struct{ width, height uint32 }

type holder struct{ ptr unsafe.Pointer }

type state struct{ link *int }
type stateView state
type record struct {
	first state
	value int
}

func (v *stateView) linkTo(p *int) {
	atomic.StorePointer((*unsafe.Pointer)(unsafe.Pointer(&v.link)), unsafe.Pointer(p))
}

func (v *stateView) linked() *int {
	return (*int)(atomic.LoadPointer((*unsafe.Pointer)(unsafe.Pointer(&v.link))))
}

func (v *stateView) outer() *record {
	return reflect.NewAt(reflect.TypeOf(record{}), unsafe.Pointer(v)).Interface().(*record)
}

type view interface {
	linkTo(*int)
	linked() *int
	outer() *record
}

func viewOf(p unsafe.Pointer) view {
	return (*stateView)(p)
}

func bits(p unsafe.Pointer) uint32 { return *(*uint32)(p) }

func same(p unsafe.Pointer) unsafe.Pointer { return p }

func main() {
	r := &record{value: 5}
	first := viewOf(unsafe.Pointer(r))
	println("initial", first.linked() == nil)
	first.linkTo(&r.value)
	r.value++
	println("first field method", *r.first.link, first.linked() == &r.value, first.outer() == r, first.outer().value)
	// An unsafe.Pointer that is kept reads the bits of what it points to.
	f := float32(1.5)
	p := unsafe.Pointer(&f)
	println("variable", *(*uint32)(p))
	println("argument", bits(unsafe.Pointer(&f)))
	println("result", *(*uint32)(same(unsafe.Pointer(&f))))
	kept := map[string]unsafe.Pointer{"f": unsafe.Pointer(&f)}
	println("map", *(*uint32)(kept["f"]))
	println("field", *(*uint32)(holder{unsafe.Pointer(&f)}.ptr))
	var any any = p
	println("interface", *(*uint32)(any.(unsafe.Pointer)))
	println("byte", *(*byte)(unsafe.Pointer(p)), *(*uint16)(p))

	// It writes them too, and still points to the same variable.
	*(*uint32)(p) = 0x40000000
	println("write", f == 2)
	*(*uint32)(p) ^= 1 << 31
	println("compound", f == -2)
	println("same", (*float32)(p) == &f, p == unsafe.Pointer(&f), *(*float32)(p) == -2)

	// Integers of the size of a word are numbers in JavaScript.
	n := -7
	q := unsafe.Pointer(&n)
	println("int", *(*uint64)(q), *(*uint32)(q), *(*int8)(q))
	u := ^uint64(0)
	println("uint64", *(*int)(unsafe.Pointer(&u)))
	flag := byte(1)
	println("bool", *(*bool)(unsafe.Pointer(&flag)))

	// Elements, arrays and structs keep their layout.
	doubles := [2]float64{1, 2}
	e := unsafe.Pointer(&doubles[1])
	println("element", *(*uint64)(e))
	pt := point{1, 2}
	s := unsafe.Pointer(&pt)
	println("struct first", *(*uint32)(s), *(*uint64)(s))
	println("struct as array", (*[2]uint32)(s)[1])
	other := (*size)(s)
	other.height = 9
	println("struct as struct", other.width, pt.y)
	pair := [2]uint32{3, 4}
	a := unsafe.Pointer(&pair)
	println("array as struct", (*point)(a).x, (*point)(a).y)

	// An atomic pointer to a struct leads back to it.
	var stored unsafe.Pointer
	atomic.StorePointer(&stored, unsafe.Pointer(&pt))
	(*point)(atomic.LoadPointer(&stored)).x = 5
	println("atomic", pt.x)

	// A nil pointer stays nil, and reading it panics.
	var none *float32
	zero := unsafe.Pointer(none)
	println("nil", zero == nil, (*uint32)(zero) == nil)
	defer func() { println("panics", recover() != nil) }()
	println(*(*uint32)(zero))
}
