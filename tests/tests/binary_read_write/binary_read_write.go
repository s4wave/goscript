// Read, Write, Encode, Decode, Append and Size handle the values that Go does, with
// its errors and panics.
package main

import (
	"bytes"
	"encoding/binary"
	"errors"
	"fmt"
	"math"
	"runtime"
	"strings"
)

func try(name string, f func()) {
	defer func() {
		r := recover()
		if r == nil {
			return
		}
		_, ok := r.(runtime.Error)
		fmt.Println(name, "PANIC", ok, r)
	}()
	f()
}

type In struct {
	A uint8
	B int16
}
type S struct {
	A int8
	B uint16
	C int32
	D uint64
	E float32
	F float64
	G [3]uint8
	H [2]In
	I bool
	J complex64
	K complex128
	_ [2]byte
	L In
	M MyI
}
type MyI int64
type MyB []byte
type Bad struct{ X int }
type Bad2 struct{ X string }
type Bad3 struct{ X []int32 }
type errR struct{}

func (errR) Read(p []byte) (int, error) { return 0, errors.New("rerr") }

type Un struct {
	a uint8
	B uint8
}

func testRW() {
	s := S{-1, 0xfffe, -3, 1 << 63, 1.5, math.Inf(-1), [3]uint8{1, 2, 3}, [2]In{{1, -2}, {3, 4}}, true, 1 + 2i, 3 - 4i, [2]byte{9, 9}, In{5, 6}, -7}
	for _, o := range []binary.ByteOrder{binary.LittleEndian, binary.BigEndian} {
		var w bytes.Buffer
		fmt.Println(binary.Write(&w, o, s), binary.Size(s), binary.Size(&s), w.Len())
		fmt.Println(w.Bytes())
		var r S
		fmt.Println(binary.Read(bytes.NewReader(w.Bytes()), o, &r), r)
		n, err := binary.Decode(w.Bytes(), o, &r)
		fmt.Println(n, err)
		n, err = binary.Decode(w.Bytes()[:5], o, &r)
		fmt.Println(n, err)
		buf := make([]byte, 100)
		n, err = binary.Encode(buf, o, &s)
		fmt.Println(n, err, buf[:n])
		n, err = binary.Encode(buf[:3], o, &s)
		fmt.Println(n, err)
		buf, err = binary.Append([]byte{1}, o, &s)
		fmt.Println(buf, err)
		for i, v := range []any{int8(-1), uint8(2), int16(-3), uint16(4), int32(-5), uint32(6), int64(-7), uint64(8), float32(1.5), 2.5, true, false, complex64(1i), 2i, []int8{-1, 2}, []uint8{1, 2}, []int16{-1}, []uint16{1, 2}, []int32{-1, 2}, []uint32{1 << 31}, []int64{-1}, []uint64{1 << 63}, []float32{1.5}, []float64{2.5}, []bool{true, false, true}, [2]int16{1, 2}, []In{{1, 2}, {3, 4}}, MyI(5), MyB{1, 2}, []complex64{1i}, [][2]uint8{{1, 2}, {3, 4}}, struct{}{}, []MyI{1, -1}, []uint8{}, []int32(nil), 5, uint(6), "abc", []int{1}, Bad{1}, Bad2{"x"}, Bad3{}, nil, []string{"a"}, map[int]int{}, &struct{ A, B uint8 }{1, 2}, []any{uint8(1)}, uintptr(3)} {
			var w bytes.Buffer
			try("write", func() { fmt.Println(i, binary.Write(&w, o, v), w.Bytes()) })
			try("size", func() { fmt.Println(binary.Size(v)) })
			try("append", func() { fmt.Println(binary.Append(nil, o, v)) })
		}
		d := []byte{0xff, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17}
		var i8 int8
		var u8 uint8
		var i16 int16
		var u16 uint16
		var i32 int32
		var u32 uint32
		var i64 int64
		var u64 uint64
		var f32 float32
		var f64 float64
		var bo bool
		var c64 complex64
		var c128 complex128
		var my MyI
		var ar [3]int16
		sl := make([]int16, 3)
		sb := make([]bool, 3)
		si := make([]In, 2)
		sf := make([]float32, 2)
		s64 := make([]uint64, 2)
		mb := make(MyB, 2)
		var un Un
		var i int
		var st string
		var e struct{}
		for k, p := range []any{&i8, &u8, &i16, &u16, &i32, &u32, &i64, &u64, &f32, &f64, &bo, &c64, &c128, &my, &ar, sl, sb, si, sf, s64, mb, &e, []int16{}, &i, &st, i, 5, u8, nil, []int{1}, ar, &sl, &un} {
			try("read", func() { fmt.Println(k, binary.Read(bytes.NewReader(d), o, p)) })
			try("decode", func() { fmt.Println(binary.Decode(d[:2], o, p)) })
		}
		fmt.Println(i8, u8, i16, u16, i32, u32, i64, u64, bo, my, ar, sl, sb, si, s64, mb, un)
		fmt.Println(f32, f64, c64, c128, sf)
		fmt.Println(binary.Read(strings.NewReader(""), o, &u16), binary.Read(strings.NewReader("a"), o, &u16), binary.Read(errR{}, o, &u16), binary.Read(strings.NewReader("abc"), o, &s))
	}
}

func main() {
	testRW()
}
