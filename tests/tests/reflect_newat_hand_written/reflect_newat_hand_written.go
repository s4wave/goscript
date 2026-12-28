package main

import (
	"bytes"
	"fmt"
	"reflect"
	"sync"
	"time"
	"unsafe"
)

// try prints what f returns under a name, or the panic of it.
func try(name string, f func() any) {
	defer func() {
		if e := recover(); e != nil {
			fmt.Println(name, "panic:", e)
		}
	}()
	fmt.Println(name, f())
}

type Mu struct {
	a  int32
	mu sync.Mutex
	n  int32
	v  []byte
	t  time.Time
	b  bytes.Buffer
	in struct{ x, y int16 }
	p  *Mu
}

// Mb has hand-written structs after a byte, and in an array.
type Mb struct {
	b  byte
	mu sync.Mutex
	c  byte
	t  time.Time
	ms [2]sync.Mutex
	bf bytes.Buffer
}

// First starts with a hand-written struct.
type First struct {
	mu sync.Mutex
	n  int32
}

func at(p unsafe.Pointer) uintptr { return uintptr(p) }

func main() {
	x := &Mu{a: 1, n: 5, v: []byte("ab")}
	x.in.y = 9
	v := reflect.ValueOf(x)
	off := func(n string) uintptr { f, _ := v.Elem().Type().FieldByName(n); return f.Offset }
	try("newat off", func() any {
		return reflect.NewAt(reflect.TypeFor[int32](), unsafe.Pointer(v.Pointer()+off("n"))).Elem().Int()
	})
	try("newat add", func() any {
		return reflect.NewAt(reflect.TypeFor[int32](), unsafe.Add(v.UnsafePointer(), off("n"))).Elem().Int()
	})
	try("newat slice", func() any {
		return string(reflect.NewAt(reflect.TypeFor[[]byte](), unsafe.Pointer(v.Pointer()+off("v"))).Elem().Bytes())
	})
	try("add", func() any { return *(*int32)(unsafe.Add(unsafe.Pointer(x), unsafe.Offsetof(x.n))) })
	try("arith", func() any { return *(*int32)(unsafe.Pointer(uintptr(unsafe.Pointer(x)) + unsafe.Offsetof(x.n))) })
	try("unsafeaddr diff", func() any { return v.Elem().Field(2).UnsafeAddr() - v.Pointer() })
	try("ptr diff", func() any { return at(unsafe.Pointer(&x.n)) - at(unsafe.Pointer(x)) })
	try("nested", func() any { return *(*int16)(unsafe.Pointer(&x.in.y)) })
	try("nested diff", func() any { return at(unsafe.Pointer(&x.in.y)) - at(unsafe.Pointer(&x.in)) })
	try("set", func() any { *(*uint32)(unsafe.Pointer(&x.n)) = 6; return x.n })
	try("unsafeaddr set", func() any {
		f := v.Elem().Field(6).Field(1)
		reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Elem().SetInt(3)
		return x.in.y
	})
	try("time", func() any {
		f := v.Elem().Field(4)
		reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Elem().Set(reflect.ValueOf(time.Unix(5, 0)))
		return x.t.Unix()
	})
	try("buf", func() any {
		f := v.Elem().Field(5)
		reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Interface().(*bytes.Buffer).WriteString("hi")
		return x.b.String()
	})
	try("self", func() any {
		f := v.Elem().Field(7)
		reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Elem().Set(v)
		return x.p == x
	})
	try("eq", func() any {
		return unsafe.Pointer(x) == v.UnsafePointer() && unsafe.Pointer(&x.a) == unsafe.Pointer(&x.a) && unsafe.Pointer(&x.n) != unsafe.Pointer(&x.a)
	})
	try("eq typed", func() any { return (*Mu)(unsafe.Pointer(x)) == x && (*Mu)(unsafe.Pointer(v.Pointer())) == x })
	try("eq first", func() any { return unsafe.Pointer(x) == unsafe.Pointer(&x.a) })
	afterByte()
	first()
}

// afterByte reaches the hand-written structs of Mb by their addresses.
func afterByte() {
	x := &Mb{}
	v := reflect.ValueOf(x).Elem()
	base := reflect.ValueOf(x).Pointer()
	for i := range v.NumField() {
		f := v.Field(i)
		p := reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr()))
		fmt.Println("after byte", v.Type().Field(i).Offset, f.UnsafeAddr()-base, p.Pointer() == f.UnsafeAddr())
	}
	fmt.Println("direct", at(unsafe.Pointer(&x.mu))-base, unsafe.Offsetof(x.mu), at(unsafe.Pointer(&x.t))-base, unsafe.Offsetof(x.t))

	m := reflect.NewAt(reflect.TypeFor[sync.Mutex](), unsafe.Pointer(v.Field(4).Index(1).UnsafeAddr())).Interface()
	m.(*sync.Mutex).Lock()
	fmt.Println("array", m == any(&x.ms[1]), x.ms[1].TryLock(), x.ms[0].TryLock())

	t := (*time.Time)(unsafe.Pointer(v.Field(3).UnsafeAddr()))
	*t = time.Unix(7, 0)
	fmt.Println("time", x.t.Unix(), t == &x.t)
	(*bytes.Buffer)(unsafe.Pointer(v.Field(5).UnsafeAddr())).WriteString("yo")
	fmt.Println("buffer", x.bf.String())

	s := make([]Mb, 3)
	w := reflect.ValueOf(s)
	fmt.Println("slice", w.Index(1).UnsafeAddr()-w.Pointer(), w.Index(2).Field(3).UnsafeAddr()-w.Pointer(), at(unsafe.Pointer(&s[2].t))-at(unsafe.Pointer(&s[0])))
}

// first gets the first field of a struct, which has the address of the struct.
func first() {
	x := &First{}
	f := reflect.ValueOf(x).Elem().Field(0)
	p := reflect.NewAt(f.Type(), unsafe.Pointer(f.UnsafeAddr())).Interface()
	p.(*sync.Mutex).Lock()
	fmt.Println("first", p == any(&x.mu), x.mu.TryLock(), f.UnsafeAddr() == at(unsafe.Pointer(x)))
}
