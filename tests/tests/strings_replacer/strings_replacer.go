// A strings.Replacer replaces as Go does, also with empty and equal old strings.
package main

import (
	"errors"
	"fmt"
	"strings"
)

var ss = []string{"", "aXbXc", "aaaa", "abcabc", "a&<b", "é\xff本"}

type errW struct{}

func (errW) Write(p []byte) (int, error) { return 1, errors.New("werr") }

func testReplacer() {
	for _, args := range [][]string{{}, {"a", "b"}, {"a", "b", "b", "a"}, {"a", "1", "a", "2"}, {"", "X"}, {"", "X", "a", "Y"}, {"a", "", "abc", "Z"}, {"abc", "Z", "a", ""}, {"é", "e", "本", "<b>"}, {"\xff", "FF"}, {"a", "aa", "X", "xx"}, {"&", "&amp;", "<", "&lt;"}, {"aa", "1", "aaa", "2"}, {"a", "b", "", "-"}, {"aXb", "[]"}} {
		r := strings.NewReplacer(args...)
		for _, s := range ss {
			var b strings.Builder
			n, err := r.WriteString(&b, s)
			fmt.Printf("%q %q %q %d %v\n", args, s, r.Replace(s), n, err)
			if b.String() != r.Replace(s) {
				fmt.Println("differ")
			}
		}
		fmt.Println(r.WriteString(errW{}, "zabcXaaa"))
	}
}

func main() {
	testReplacer()
}
