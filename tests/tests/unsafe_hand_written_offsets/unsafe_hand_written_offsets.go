package main

import (
	"bytes"
	"fmt"
	"reflect"
	"sync"
	"time"
	"unsafe"
)

// A and the types after it hold structs of hand-written packages after a byte,
// first, twice in a row, nested, in arrays and in generic structs.
type A struct {
	B  byte
	Mu sync.Mutex
	C  byte
	T  time.Time
	D  uint16
}
type F struct {
	Mu sync.Mutex
	B  byte
	W  uint32
}
type Tw struct {
	B    byte
	M, N sync.Mutex
	C    byte
	T, U time.Time
	D    byte
	Buf  bytes.Buffer
	E    byte
}
type N struct {
	B byte
	A A
	C byte
	F F
	D byte
	E F
}
type Ar struct {
	B byte
	M [3]sync.Mutex
	C byte
	T [2]time.Time
	D byte
	A [2]A
	E uint16
	W sync.WaitGroup
	O sync.Once
	G byte
	R sync.RWMutex
	H byte
}
type Em struct {
	X byte
	sync.Mutex
	Y byte
	bytes.Buffer
	Z int16
}
type G[T any] struct {
	X  T
	Mu sync.Mutex
	Y  T
	T  time.Time
	Z  T
}

// M2 is a named array of such structs.
type M2 [2]sync.Mutex
type Q struct {
	B byte
	M M2
	C byte
	T [2][2]time.Time
	D byte
}

type Plain struct {
	B byte
	S struct {
		C byte
		T time.Time
	}
	D byte
	P *sync.Mutex
	E byte
}

func u(p unsafe.Pointer) uintptr { return uintptr(p) }

// fields prints the offset of each field as reflect tells it and by addresses.
func fields(name string, p any) {
	v := reflect.ValueOf(p).Elem()
	base := reflect.ValueOf(p).Pointer()
	for i := 0; i < v.NumField(); i++ {
		f := v.Type().Field(i)
		d := v.Field(i).UnsafeAddr() - base
		fmt.Println(name, f.Name, f.Offset, d, f.Offset == d)
	}
}

func main() {
	p := func(a ...any) { fmt.Println(a...) }
	{
		var s A
		b := u(unsafe.Pointer(&s))
		p("A", u(unsafe.Pointer(&s.Mu))-b, unsafe.Offsetof(s.Mu), u(unsafe.Pointer(&s.C))-b, unsafe.Offsetof(s.C), u(unsafe.Pointer(&s.T))-b, unsafe.Offsetof(s.T), u(unsafe.Pointer(&s.D))-b, unsafe.Offsetof(s.D))
	}
	{ // parts first
		var s A
		m, c := u(unsafe.Pointer(&s.Mu)), u(unsafe.Pointer(&s.T))
		p("A2", c-m, m-u(unsafe.Pointer(&s)))
	}
	{
		var s A
		s.D, s.C = 7, 8
		p("A3", *(*uint16)(unsafe.Add(unsafe.Pointer(&s), unsafe.Offsetof(s.D))), *(*byte)(unsafe.Add(unsafe.Pointer(&s), unsafe.Offsetof(s.C))))
		m := (*sync.Mutex)(unsafe.Add(unsafe.Pointer(&s), unsafe.Offsetof(s.Mu)))
		p("A4", m == &s.Mu, (*time.Time)(unsafe.Add(unsafe.Pointer(&s), unsafe.Offsetof(s.T))) == &s.T)
		m.Lock()
		p("A5", s.Mu.TryLock())
	}
	fields("Q", &Q{})
	fields("A", &A{})
	fields("F", &F{})
	fields("Tw", &Tw{})
	fields("N", &N{})
	fields("Ar", &Ar{})
	fields("Em", &Em{})
	fields("Plain", &Plain{})
	{
		var s N
		b := u(unsafe.Pointer(&s))
		p("N", u(unsafe.Pointer(&s.A.Mu))-b, u(unsafe.Pointer(&s.A.D))-b, u(unsafe.Pointer(&s.F.W))-b, u(unsafe.Pointer(&s.E.Mu))-b, u(unsafe.Pointer(&s.E.W))-b)
		fields("N.A", &s.A)
		fields("N.E", &s.E)
	}
	{
		var s Ar
		b := u(unsafe.Pointer(&s))
		p("Ar", u(unsafe.Pointer(&s.M[1]))-b, u(unsafe.Pointer(&s.M[2]))-b, u(unsafe.Pointer(&s.T[1]))-b, u(unsafe.Pointer(&s.A[1]))-b, u(unsafe.Pointer(&s.A[1].D))-b)
	}
	{
		s := make([]A, 3)
		b := u(unsafe.Pointer(&s[0]))
		p("SA", u(unsafe.Pointer(&s[1]))-b, u(unsafe.Pointer(&s[2].Mu))-b, u(unsafe.Pointer(&s[2].T))-b, unsafe.Sizeof(s[0]))
		m := make([]sync.Mutex, 3)
		p("SM", u(unsafe.Pointer(&m[2]))-u(unsafe.Pointer(&m[0])))
	}
	{
		var s G[byte]
		b := u(unsafe.Pointer(&s))
		p("G", u(unsafe.Pointer(&s.Mu))-b, u(unsafe.Pointer(&s.Y))-b, u(unsafe.Pointer(&s.T))-b, u(unsafe.Pointer(&s.Z))-b)
		fields("G", &s)
		fields("G64", &G[int64]{})
	}
	{
		var s struct {
			B  byte
			Mu sync.Mutex
			C  byte
			T  time.Time
			D  byte
		}
		b := u(unsafe.Pointer(&s))
		p("anon", u(unsafe.Pointer(&s.Mu))-b, u(unsafe.Pointer(&s.C))-b, u(unsafe.Pointer(&s.T))-b, u(unsafe.Pointer(&s.D))-b)
		fields("anon", &s)
	}
	p("sizes", unsafe.Sizeof(A{}), unsafe.Sizeof(Ar{}), reflect.TypeOf(A{}).Size(), reflect.TypeOf(sync.Mutex{}).Size())
}
