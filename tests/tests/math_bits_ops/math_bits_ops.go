// The math/bits functions count, rotate, multiply and divide as Go does, with its
// panics.
package main

import (
	"fmt"
	"math/bits"
	"runtime"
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

var u64 = []uint64{0, 3, 0x80000000, 0x123456789abcdef0, 1<<64 - 1}

func testBits() {
	for _, x := range u64 {
		a, b, c, d := uint8(x), uint16(x), uint32(x), uint(x)
		fmt.Println(x, bits.LeadingZeros(d), bits.LeadingZeros8(a), bits.LeadingZeros16(b), bits.LeadingZeros32(c), bits.LeadingZeros64(x),
			bits.TrailingZeros(d), bits.TrailingZeros8(a), bits.TrailingZeros16(b), bits.TrailingZeros32(c), bits.TrailingZeros64(x),
			bits.OnesCount(d), bits.OnesCount8(a), bits.OnesCount16(b), bits.OnesCount32(c), bits.OnesCount64(x),
			bits.Len(d), bits.Len8(a), bits.Len16(b), bits.Len32(c), bits.Len64(x))
		fmt.Println(bits.Reverse(d), bits.Reverse8(a), bits.Reverse16(b), bits.Reverse32(c), bits.Reverse64(x), bits.ReverseBytes(d), bits.ReverseBytes16(b), bits.ReverseBytes32(c), bits.ReverseBytes64(x))
		for _, k := range []int{0, 7, 33, 64, -1, -1000} {
			fmt.Println(k, bits.RotateLeft(d, k), bits.RotateLeft8(a, k), bits.RotateLeft16(b, k), bits.RotateLeft32(c, k), bits.RotateLeft64(x, k))
		}
		for _, y := range u64 {
			e, f := uint(y), uint32(y)
			for _, cr := range []uint64{0, 1} {
				fmt.Println(x, y, cr)
				fmt.Println(bits.Add(d, e, uint(cr)))
				fmt.Println(bits.Add32(c, f, uint32(cr)))
				fmt.Println(bits.Add64(x, y, cr))
				fmt.Println(bits.Sub(d, e, uint(cr)))
				fmt.Println(bits.Sub32(c, f, uint32(cr)))
				fmt.Println(bits.Sub64(x, y, cr))
			}
			fmt.Println(bits.Mul(d, e))
			fmt.Println(bits.Mul32(c, f))
			fmt.Println(bits.Mul64(x, y))
			for _, lo := range []uint64{7, 1 << 63} {
				try("div", func() { fmt.Println(bits.Div(d, uint(lo), e)) })
				try("div32", func() { fmt.Println(bits.Div32(c, uint32(lo), f)) })
				try("div64", func() { fmt.Println(bits.Div64(x, lo, y)) })
				try("rem", func() { fmt.Println(bits.Rem(d, uint(lo), e)) })
				try("rem32", func() { fmt.Println(bits.Rem32(c, uint32(lo), f)) })
				try("rem64", func() { fmt.Println(bits.Rem64(x, lo, y)) })
			}
		}
	}
	fmt.Println(bits.UintSize)
	fs := []func(uint) int{bits.Len, bits.OnesCount, bits.TrailingZeros}
	for _, f := range fs {
		fmt.Println(f(40))
	}
}

func main() {
	testBits()
}
