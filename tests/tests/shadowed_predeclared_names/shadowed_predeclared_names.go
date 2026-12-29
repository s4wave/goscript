// Variables, constants, fields and parameters may take the names of predeclared
// identifiers, true, false and nil too.
package main

import (
	"fmt"
)

func shadow(true bool, nil int, len string, iota int) (bool, int, string, int) {
	f := func() bool { return true }
	false := !f()
	return false, nil, len, iota
}

type SH struct{ true, nil int }

func testShadow() {
	fmt.Println(shadow(false, 3, "x", 4))
	cap := func(x int) int { return x + 1 }
	max, min := 1, 2
	new := func(s string) string { return "new" + s }
	append := []int{1}
	copy, delete, print, panic, recover, close, make, real, complex, imag, clear := 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
	fmt.Println(cap(1), max, min, new("q"), append, copy, delete, print, panic, recover, close, make, real, complex, imag, clear)
	int := 5
	string := "s"
	error := 3.5
	any := int + 1
	byte := func() int64 { return 7 }
	fmt.Println(int, string, error, any, byte())
	for true := 0; true < 2; true++ {
		fmt.Println(true)
	}
	const nil = 9
	{
		const true = 2 > 3
		fmt.Println(true, nil)
	}
	s := SH{true: 1, nil: 2}
	fmt.Println(s.true, s.nil)
	p := &true2
	*p = 4
	fmt.Println(true2)
	fmt.Println(nilv(7))
}

var true2 = 3

func nilv(nil int) bool {
	x := 7
	return x == nil
}

type any2 = interface{}

func main() {
	testShadow()
}
