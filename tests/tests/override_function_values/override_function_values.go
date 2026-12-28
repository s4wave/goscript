// Functions of handwritten packages that take callbacks can be used as values.
package main

import (
	"bytes"
	"fmt"
	"slices"
	"strings"
	"unicode"
)

type trimmer struct {
	trim func(string, func(rune) bool) string
}

func apply(f func(string, func(rune) bool) string, s string) string {
	return f(s, unicode.IsDigit)
}

func main() {
	// They go through a variable, a slice, a struct field and a parameter.
	index := strings.IndexFunc
	fmt.Println(index("abC", unicode.IsUpper))
	for _, f := range []func(string, func(rune) bool) string{strings.TrimFunc, strings.TrimLeftFunc} {
		fmt.Printf("%q %q\n", f("12ab3", unicode.IsDigit), apply(f, "4c4"))
	}
	t := trimmer{strings.TrimRightFunc}
	fmt.Printf("%q\n", t.trim("ab12", func(r rune) bool { return r < 'a' }))

	// So do functions on bytes and generic ones.
	fields := bytes.FieldsFunc
	fmt.Printf("%q\n", fields([]byte("a1b2"), unicode.IsDigit))
	sort := slices.SortFunc[[]int]
	s := []int{1, 3, 2}
	sort(s, func(a, b int) int { return b - a })
	fmt.Println(s)
}
