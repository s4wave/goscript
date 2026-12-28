// ParseComplex accepts the numbers that Go accepts, and gives infinities with
// ErrRange for parts out of range. The errors quote their input as Go does.
package main

import (
	"fmt"
	"strconv"
)

func main() {
	for _, s := range []string{
		"", " ", "()", "(1", "1)", "0", "1", "i", "1i", "+i", "-1i", "(1+2i)", "1+2", "1+2i ",
		"1++2i", "1+-2i", "1-+2i", "1--2i", "1e3-1e-3i", "1e400", "1e400i", "1e400-1e400i",
		"1+1e400i", "nan", "nani", "NaN+NaNi", "nan-nani", "inf", "-Inf", "+infi", "inf+nani",
		"Infinity-infinityi", "+nan", "infx", "0x1p2+0x1p-2i", "0x1", "0x1p", "1_0", "0x_1p0",
		"1e", ".", ".5+.5i", "5.i", "3e38+3i", "1e39-1e39i", "1e+2-3i", "infi", "ii", "1ii",
	} {
		for _, size := range []int{64, 128} {
			c, err := strconv.ParseComplex(s, size)
			fmt.Println(strconv.Quote(s), size, c, err)
		}
	}
	for _, s := range []string{"\x00", "a\tb\n", "\a\b\f\r\v\x7f", "\"\\'", "é世", "\xffa\xc3", "\u200b\u2028\ufeff\u00a0\u0085"} {
		_, err := strconv.Atoi(s)
		fmt.Println(err)
	}
	_, err := strconv.ParseFloat("x", 64)
	fmt.Printf("%T %#v\n", err, err.(*strconv.NumError).Func)
}
