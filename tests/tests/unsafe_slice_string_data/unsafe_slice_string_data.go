package main

import (
	"fmt"
	"unsafe"
)

func try(name string, f func() any) {
	defer func() {
		if e := recover(); e != nil {
			fmt.Println(name, "PANIC", e)
		}
	}()
	v := f()
	fmt.Println(name, v)
}

type S struct {
	A int32
	N string
	B [6]byte
	L []uint16
	R [2][2]float32
	E []string
}
type G[T any] struct {
	A T
	B [3]T
	S []T
}
type P struct{ X, Y int32 }
type MyStr string
type Bs []byte

func at(p unsafe.Pointer) uintptr { return uintptr(p) }
func data[T any](s []T) *T        { return unsafe.SliceData(s) }
func again[T any](s []T) []T      { return unsafe.Slice(unsafe.SliceData(s), len(s)) }
func str[T ~string](s T) string   { return unsafe.String(unsafe.StringData(string(s)), len(s)) }
func b2s(b []byte) string         { return *(*string)(unsafe.Pointer(&b)) }
func b2s2(b []byte) string        { return unsafe.String(unsafe.SliceData(b), len(b)) }
func s2b(s string) []byte         { return unsafe.Slice(unsafe.StringData(s), len(s)) }

func main() {
	try("slicedata eq", func() any { s := []uint32{1, 2, 3}; return unsafe.SliceData(s) == &s[0] })
	try("slicedata eq typed ptr", func() any { s := []uint32{1, 2, 3}; return &s[1] == unsafe.SliceData(s[1:]) })
	try("slicedata uptr", func() any {
		s := []uint32{1, 2, 3}
		return at(unsafe.Pointer(unsafe.SliceData(s[1:]))) - at(unsafe.Pointer(&s[0]))
	})
	try("slicedata deref", func() any { s := []uint32{1, 2, 3}; p := unsafe.SliceData(s[1:]); *p = 9; return fmt.Sprint(*p, s) })
	try("slicedata deref str", func() any { s := []string{"a", "b"}; p := unsafe.SliceData(s); *p = "z"; return fmt.Sprint(*p, s) })
	try("slicedata deref struct", func() any {
		s := []P{{1, 2}, {3, 4}}
		p := unsafe.SliceData(s[1:])
		p.X = 7
		return fmt.Sprint(p.X, *p, s)
	})
	try("slicedata add", func() any {
		s := []uint32{1, 2, 3}
		return *(*uint32)(unsafe.Add(unsafe.Pointer(unsafe.SliceData(s)), 8))
	})
	try("slicedata add struct", func() any { s := []P{{1, 2}, {3, 4}}; return *(*P)(unsafe.Add(unsafe.Pointer(unsafe.SliceData(s)), 8)) })
	try("slicedata add str", func() any {
		s := []string{"a", "b"}
		return *(*string)(unsafe.Add(unsafe.Pointer(unsafe.SliceData(s)), 16))
	})
	try("slicedata add i64", func() any { s := []int64{1, -2}; return *(*uint64)(unsafe.Add(unsafe.Pointer(unsafe.SliceData(s)), 8)) })
	try("slicedata add int", func() any { s := []int{1, -2}; return *(*int)(unsafe.Add(unsafe.Pointer(unsafe.SliceData(s)), 8)) })
	try("slicedata cast", func() any { s := []float32{1, 2}; return *(*uint32)(unsafe.Pointer(unsafe.SliceData(s))) })
	try("slicedata cast arr", func() any { s := []uint32{1, 2}; return *(*[8]byte)(unsafe.Pointer(unsafe.SliceData(s))) })
	try("slicedata cast struct", func() any { s := []int32{1, 2}; return *(*P)(unsafe.Pointer(unsafe.SliceData(s))) })
	try("slicedata struct cast", func() any { s := []P{{1, 2}}; return *(*[2]int32)(unsafe.Pointer(unsafe.SliceData(s))) })
	try("slicedata nil", func() any { var s []int; return unsafe.SliceData(s) == nil })
	try("slicedata empty", func() any { return unsafe.SliceData([]int{}) != nil })
	try("slicedata empty add", func() any { p := unsafe.SliceData([]int{}); return unsafe.Slice(p, 0) != nil })
	try("slicedata cap", func() any { s := make([]uint16, 0, 4); p := unsafe.SliceData(s); *p = 5; return s[:1] })
	try("slicedata cap str", func() any { s := make([]string, 0, 4); p := unsafe.SliceData(s); *p = "q"; return s[:1] })
	try("slicedata cap eq", func() any { s := make([]uint16, 1, 4); return unsafe.SliceData(s[:0]) == &s[0] })
	try("slicedata cap uptr", func() any {
		s := make([]uint16, 2, 4)
		return at(unsafe.Pointer(unsafe.SliceData(s[2:]))) - at(unsafe.Pointer(&s[0]))
	})
	try("slicedata end", func() any { s := []uint16{1, 2}; return unsafe.SliceData(s[2:]) != nil })
	try("slicedata stable", func() any { s := []uint16{1, 2}; return unsafe.SliceData(s) == unsafe.SliceData(s[:1]) })
	try("slicedata differs", func() any { s := []uint16{1, 2}; return unsafe.SliceData(s) == unsafe.SliceData(s[1:]) })
	try("slicedata key", func() any { s := []uint16{1, 2}; m := map[*uint16]int{&s[0]: 4}; return m[unsafe.SliceData(s)] })
	try("slicedata iface", func() any { s := []uint16{1, 2}; var a, b any = unsafe.SliceData(s), &s[0]; return a == b })
	try("slicedata iface assert", func() any {
		s := []uint16{1, 2}
		var a any = unsafe.SliceData(s)
		p, ok := a.(*uint16)
		return fmt.Sprint(ok, *p)
	})
	try("slicedata printT", func() any { s := []uint16{1, 2}; return fmt.Sprintf("%T", unsafe.SliceData(s)) })
	try("slicedata ptr param", func() any {
		s := []uint16{1, 2}
		f := func(p *uint16) { *p += 5 }
		f(unsafe.SliceData(s[1:]))
		return s
	})
	try("slicedata struct method", func() any {
		s := []S{{A: 1}, {A: 2}}
		p := unsafe.SliceData(s[1:])
		p.B[1] = 3
		return fmt.Sprint(s[1].A, s[1].B)
	})
	try("slicedata uptr cmp nil", func() any { var s []byte; return at(unsafe.Pointer(unsafe.SliceData(s))) })
	try("again", func() any {
		s := []uint32{1, 2, 3}
		r := again(s[1:])
		r[0] = 8
		return fmt.Sprint(s, r, len(r), cap(r))
	})
	try("again str", func() any { s := []string{"a", "b"}; r := again(s); r[0] = "c"; return fmt.Sprint(s, r) })
	try("again nil", func() any { return again([]int(nil)) == nil })
	try("again empty", func() any { return again([]int{}) == nil })
	try("again struct", func() any { s := []P{{1, 2}}; r := again(s); r[0].X = 5; return fmt.Sprint(s, r) })
	try("data gen", func() any { s := []float64{1, 2}; return *data(s[1:]) })
	try("slice over", func() any { s := []uint32{1, 2, 3, 4}; return unsafe.Slice(unsafe.SliceData(s[:1]), 4) })
	try("slice other", func() any {
		s := []uint32{1, 2}
		return unsafe.Slice((*uint16)(unsafe.Pointer(unsafe.SliceData(s))), 4)
	})
	try("slice of var", func() any { x := uint32(0x01020304); s := unsafe.Slice(&x, 1); s[0]++; return x })
	try("slice of var str", func() any { x := "a"; s := unsafe.Slice(&x, 1); s[0] = "b"; return fmt.Sprint(x, len(s), cap(s)) })
	try("slice of var struct", func() any { x := P{1, 2}; s := unsafe.Slice(&x, 1); s[0].Y = 5; return fmt.Sprint(x, s) })
	try("slice of var bytes", func() any { x := uint32(0x01020304); return unsafe.Slice((*byte)(unsafe.Pointer(&x)), 4) })
	try("slice of field", func() any { s := &S{A: 4}; x := unsafe.Slice(&s.A, 1); x[0] = 6; return s.A })
	try("slice of field str", func() any { s := &S{N: "n"}; x := unsafe.Slice(&s.N, 1); x[0] = "m"; return s.N })
	try("slice of ptr", func() any { p := &P{}; x := unsafe.Slice(&p, 1); x[0] = nil; return p == nil })
	try("slice nil 0", func() any { return unsafe.Slice((*int)(nil), 0) == nil })
	try("slice nil 1", func() any { n := 1; return unsafe.Slice((*int)(nil), n) })
	try("slice neg", func() any { n := -1; x := 1; return unsafe.Slice(&x, n) })
	try("slice neg elem", func() any { n := -1; x := []int{1}; return unsafe.Slice(&x[0], n) })
	try("slice 0", func() any { x := 1; s := unsafe.Slice(&x, 0); return fmt.Sprint(s == nil, len(s)) })
	try("slice array", func() any {
		a := [4]uint16{1, 2, 3, 4}
		s := unsafe.Slice(&a[1], 2)
		s[1] = 9
		return fmt.Sprint(a, len(s), cap(s))
	})
	try("slice big", func() any { n := int64(2); x := []int{1, 2}; return unsafe.Slice(&x[0], n) })
	try("slice u8 len", func() any { n := uint8(2); x := []int{1, 2}; return unsafe.Slice(&x[0], n) })
	try("string", func() any { return unsafe.String(unsafe.StringData("héllo"), 6) })
	try("string part", func() any { return unsafe.String(unsafe.StringData("héllo"), 3) })
	try("string empty", func() any { return fmt.Sprintf("%q", unsafe.String(unsafe.StringData(""), 0)) })
	try("string nil", func() any { return fmt.Sprintf("%q", unsafe.String(nil, 0)) })
	try("string nil 1", func() any { n := 1; return unsafe.String(nil, n) })
	try("string neg", func() any { n := -1; return unsafe.String(unsafe.StringData("a"), n) })
	try("string neg bytes", func() any { n := -1; b := []byte("a"); return unsafe.String(&b[0], n) })
	try("string gen", func() any { return str(MyStr("abc")) })
	try("string from slice", func() any { b := []byte("abc"); return b2s2(b[1:]) })
	try("string from elem", func() any { b := []byte("abc"); return unsafe.String(&b[1], 2) })
	try("string from arr", func() any { b := [4]byte{'a', 'b', 'c', 'd'}; return unsafe.String(&b[1], 2) })
	try("string from field", func() any { s := &S{B: [6]byte{'a', 'b', 'c'}}; return unsafe.String(&s.B[1], 2) })
	try("string from u32", func() any { x := uint32(0x64636261); return unsafe.String((*byte)(unsafe.Pointer(&x)), 4) })
	try("string from u32s", func() any { x := []uint32{0x64636261, 0x65}; return unsafe.String((*byte)(unsafe.Pointer(&x[0])), 5) })
	try("string from empty slice", func() any { return b2s2([]byte{}) == "" && b2s2(nil) == "" })
	try("string invalid utf8", func() any { return fmt.Sprintf("%q", b2s2([]byte{0xff, 0x61, 0xc3})) })
	try("stringdata bytes", func() any { return s2b("héllo") })
	try("stringdata bytes empty", func() any { return len(s2b("")) })
	try("stringdata deref", func() any { s := "xyz"; return *unsafe.StringData(s[1:]) })
	try("stringdata add", func() any { return *(*byte)(unsafe.Add(unsafe.Pointer(unsafe.StringData("xyz")), 2)) })
	try("stringdata u32", func() any { return *(*uint32)(unsafe.Pointer(unsafe.StringData("abcd"))) })
	try("stringdata same", func() any { s := "xyz"; return unsafe.StringData(s) == unsafe.StringData(s) })
	try("stringdata ptr var", func() any { s := "xyz"; p := unsafe.StringData(s); return p == p && p != nil })
	try("stringdata arr", func() any { return *(*[3]byte)(unsafe.Pointer(unsafe.StringData("xyz"))) })
	try("stringdata add string", func() any {
		s := "wxyz"
		return unsafe.String((*byte)(unsafe.Add(unsafe.Pointer(unsafe.StringData(s)), 1)), 2)
	})
	try("stringdata slice window", func() any { s := "wxyz"; b := s2b(s)[1:3]; return b2s2(b) })
	try("b2s header", func() any { return b2s([]byte("hdr")) })
	try("bs named", func() any { b := Bs("abc"); return unsafe.String(unsafe.SliceData(b), 2) })
	try("field L", func() any {
		s := &S{L: []uint16{1, 2, 3}}
		p := unsafe.SliceData(s.L)
		*(*uint16)(unsafe.Add(unsafe.Pointer(p), 2)) = 9
		return s.L
	})
	try("field via view", func() any {
		s := &S{L: []uint16{1, 2, 3}}
		l := *(*[]uint16)(unsafe.Pointer(&s.L))
		l[0] = 5
		return s.L
	})
	try("field via add", func() any {
		s := &S{L: []uint16{1, 2, 3}}
		l := *(*[]uint16)(unsafe.Add(unsafe.Pointer(s), unsafe.Offsetof(s.L)))
		return unsafe.Slice(unsafe.SliceData(l), 2)
	})
	try("field E", func() any { s := &S{E: []string{"p", "q"}}; return unsafe.Slice(unsafe.SliceData(s.E), 2) })
	try("field R flat", func() any { s := &S{}; f := unsafe.Slice(&s.R[0][0], 4); f[3] = 2; return s.R })
	try("field R slicedata", func() any {
		s := &S{}
		p := unsafe.Pointer(unsafe.SliceData(s.R[1][:]))
		return at(p) - at(unsafe.Pointer(s))
	})
	try("field B slicedata", func() any {
		s := &S{}
		p := unsafe.Pointer(unsafe.SliceData(s.B[2:]))
		return at(p) - at(unsafe.Pointer(s))
	})
	try("field B slicedata empty", func() any {
		s := &S{}
		p := unsafe.Pointer(unsafe.SliceData(s.B[2:2]))
		return at(p) - at(unsafe.Pointer(s))
	})
	try("field B string", func() any { s := &S{B: [6]byte{65, 66, 67}}; return unsafe.String(unsafe.SliceData(s.B[:]), 3) })
	try("gen", func() any {
		g := &G[uint32]{B: [3]uint32{1, 2, 3}, S: []uint32{4, 5}}
		return fmt.Sprint(unsafe.Slice(&g.B[0], 3), again(g.S), at(unsafe.Pointer(unsafe.SliceData(g.B[1:])))-at(unsafe.Pointer(g)))
	})
	try("gen str", func() any {
		g := &G[string]{B: [3]string{"1", "2", "3"}, S: []string{"4"}}
		return fmt.Sprint(unsafe.Slice(&g.B[1], 2), again(g.S), at(unsafe.Pointer(unsafe.SliceData(g.B[1:])))-at(unsafe.Pointer(g)))
	})
	try("gen u8", func() any { g := &G[uint8]{S: []uint8{4, 5}}; return again(g.S) })
	try("view then data", func() any {
		x := []uint32{1, 2}
		v := unsafe.Slice((*byte)(unsafe.Pointer(&x[0])), 8)
		p := unsafe.SliceData(v[4:])
		*p = 7
		return fmt.Sprint(x, at(unsafe.Pointer(p))-at(unsafe.Pointer(&x[0])))
	})
	try("view struct then data", func() any {
		x := []P{{1, 2}, {3, 4}}
		v := unsafe.Slice((*int32)(unsafe.Pointer(&x[0])), 4)
		p := unsafe.SliceData(v[2:])
		*p = 7
		return fmt.Sprint(x, v)
	})
	try("view struct slice", func() any {
		x := []P{{1, 2}, {3, 4}}
		v := unsafe.Slice((*int32)(unsafe.Pointer(&x[0])), 4)
		w := unsafe.Slice((*P)(unsafe.Pointer(unsafe.SliceData(v))), 2)
		w[1].Y = 8
		return fmt.Sprint(x, w[0])
	})
	try("view string", func() any { x := []P{{0x62610000 >> 16, 2}}; return unsafe.String((*byte)(unsafe.Pointer(&x[0])), 2) })
	try("ptr array of slicedata", func() any {
		s := []uint32{1, 2, 3}
		a := (*[3]uint32)(unsafe.Pointer(unsafe.SliceData(s)))
		a[1] = 7
		return s
	})
	try("ptr array of slicedata str", func() any {
		s := []string{"1", "2"}
		a := (*[2]string)(unsafe.Pointer(unsafe.SliceData(s)))
		a[1] = "7"
		return s
	})
}
