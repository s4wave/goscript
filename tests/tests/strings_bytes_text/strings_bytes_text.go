// The strings and bytes functions split, search, trim and map text as Go does,
// also text that is not valid UTF-8.
package main

import (
	"bytes"
	"fmt"
	"strings"
	"unicode"
	"unicode/utf8"
)

var ss = []string{"", "aXbXc", " hé \n", "\xff\xfeab"}
var seps = []string{"", "X", "é"}
var rs = []rune{'a', 'é', 0xFFFD, -1}

func isB(r rune) bool { return r == 'b' || r == 'X' || r == '本' || r == utf8.RuneError }

func bq(b []byte) string { return fmt.Sprintf("%q/%t", b, b == nil) }
func bqs(b [][]byte) string {
	s := fmt.Sprintf("nil=%t len=%d", b == nil, len(b))
	for _, x := range b {
		s += fmt.Sprintf(" %q:%d:%t", x, len(x), x == nil)
	}
	return s
}
func bcaps(b [][]byte) string {
	s := ""
	for i, x := range b {
		if i < len(b)-1 {
			s += fmt.Sprint(cap(x) == len(x), " ")
		}
	}
	return s
}

func testS1() {
	for _, s := range ss {
		b := []byte(s)
		p := func(n string, v ...any) { fmt.Printf("%q %s %q\n", s, n, v) }
		p("Upper", strings.ToUpper(s), bytes.ToUpper(b))
		p("Lower", strings.ToLower(s), bytes.ToLower(b))
		p("Title", strings.Title(s), bytes.Title(b), strings.ToTitle(s), bytes.ToTitle(b))
		p("Special", strings.ToUpperSpecial(unicode.TurkishCase, s), strings.ToLowerSpecial(unicode.TurkishCase, s), strings.ToTitleSpecial(unicode.TurkishCase, s), bytes.ToUpperSpecial(unicode.TurkishCase, b), bytes.ToLowerSpecial(unicode.TurkishCase, b), bytes.ToTitleSpecial(unicode.AzeriCase, b))
		p("Fields", strings.Fields(s), len(strings.Fields(s)))
		fmt.Println("BFields", bqs(bytes.Fields(b)), bcaps(bytes.Fields(b)), bqs(bytes.FieldsFunc(b, isB)))
		p("FieldsFunc", strings.FieldsFunc(s, isB))
		p("TrimSpace", strings.TrimSpace(s), bq(bytes.TrimSpace(b)))
		p("Runes", bytes.Runes(b))
		p("Valid", strings.ToValidUTF8(s, "?"), strings.ToValidUTF8(s, ""), bytes.ToValidUTF8(b, []byte("<>")), bq(bytes.ToValidUTF8(b, nil)))
		p("Map", strings.Map(func(r rune) rune {
			if r == 'a' {
				return -1
			}
			if r == 'b' {
				return 'ß'
			}
			if r == 'c' {
				return 0x110000
			}
			return r
		}, s), bytes.Map(func(r rune) rune {
			if r == 'a' {
				return -1
			}
			if r == 'b' {
				return 0xD800
			}
			return r + 1
		}, b))
		p("Trims", strings.TrimFunc(s, isB), strings.TrimLeftFunc(s, isB), strings.TrimRightFunc(s, isB), bq(bytes.TrimFunc(b, isB)), bq(bytes.TrimLeftFunc(b, isB)), bq(bytes.TrimRightFunc(b, isB)))
		p("IdxFunc", strings.IndexFunc(s, isB), strings.LastIndexFunc(s, isB), bytes.IndexFunc(b, isB), bytes.LastIndexFunc(b, isB), strings.ContainsFunc(s, isB), bytes.ContainsFunc(b, isB))
		for _, r := range rs {
			fmt.Printf("%q %x %d %d %t %t\n", s, r, strings.IndexRune(s, r), bytes.IndexRune(b, r), strings.ContainsRune(s, r), bytes.ContainsRune(b, r))
		}
		for _, c := range []byte{0, 'a', 0xff, 0x97, ' '} {
			fmt.Println(strings.IndexByte(s, c), strings.LastIndexByte(s, c), bytes.IndexByte(b, c), bytes.LastIndexByte(b, c))
		}
		for l := range strings.Lines(s) {
			fmt.Printf("line %q\n", l)
		}
		for l := range bytes.Lines(b) {
			fmt.Printf("bline %q %t\n", l, cap(l) == len(l))
		}
		for l := range strings.FieldsSeq(s) {
			fmt.Printf("f %q\n", l)
		}
		for l := range bytes.FieldsFuncSeq(b, isB) {
			fmt.Printf("ff %q\n", l)
		}
		for _, sep := range seps {
			sb := []byte(sep)
			q := func(n string, v ...any) { fmt.Printf("%q %q %s %q\n", s, sep, n, v) }
			q("Split", strings.Split(s, sep), strings.SplitAfter(s, sep))
			fmt.Println("BSplit", bqs(bytes.Split(b, sb)), bqs(bytes.SplitAfter(b, sb)), bcaps(bytes.Split(b, sb)))
			for _, n := range []int{0, 1, 2} {
				q("N", n, strings.SplitN(s, sep, n), strings.SplitAfterN(s, sep, n), strings.Replace(s, sep, "<é>", n), bytes.Replace(b, sb, []byte("-"), n), strings.SplitN(s, sep, n) == nil)
				fmt.Println("BN", bqs(bytes.SplitN(b, sb, n)), bqs(bytes.SplitAfterN(b, sb, n)))
			}
			q("Index", strings.Index(s, sep), strings.LastIndex(s, sep), strings.Count(s, sep), strings.IndexAny(s, sep), strings.LastIndexAny(s, sep), strings.Contains(s, sep), strings.ContainsAny(s, sep))
			q("BIndex", bytes.Index(b, sb), bytes.LastIndex(b, sb), bytes.Count(b, sb), bytes.IndexAny(b, sep), bytes.LastIndexAny(b, sep), bytes.Contains(b, sb), bytes.ContainsAny(b, sep))
			q("Trim", strings.Trim(s, sep), strings.TrimLeft(s, sep), strings.TrimRight(s, sep), strings.TrimPrefix(s, sep), strings.TrimSuffix(s, sep), strings.HasPrefix(s, sep), strings.HasSuffix(s, sep))
			q("BTrim", bq(bytes.Trim(b, sep)), bq(bytes.TrimLeft(b, sep)), bq(bytes.TrimRight(b, sep)), bq(bytes.TrimPrefix(b, sb)), bq(bytes.TrimSuffix(b, sb)), bytes.HasPrefix(b, sb), bytes.HasSuffix(b, sb))
			c1, c2, ok := strings.Cut(s, sep)
			d1, d2, ok2 := bytes.Cut(b, sb)
			q("Cut", c1, c2, ok, bq(d1), bq(d2), ok2)
			c1, c2, ok = strings.CutLast(s, sep)
			q("CutLast", c1, c2, ok)
			d1, d2, ok2 = bytes.CutLast(b, sb)
			q("BCutLast", bq(d1), bq(d2), ok2)
			e1, ok3 := strings.CutPrefix(s, sep)
			e2, ok4 := bytes.CutPrefix(b, sb)
			e3, ok5 := strings.CutSuffix(s, sep)
			e4, ok6 := bytes.CutSuffix(b, sb)
			q("CutP", e1, ok3, bq(e2), ok4, e3, ok5, bq(e4), ok6)
			q("Fold", strings.EqualFold(s, sep), bytes.EqualFold(b, sb), strings.Compare(s, sep), bytes.Compare(b, sb), bytes.Equal(b, sb), strings.ReplaceAll(s, sep, ""), bq(bytes.ReplaceAll(b, sb, nil)))
			for l := range strings.SplitSeq(s, sep) {
				fmt.Printf("%q ", l)
			}
			for l := range strings.SplitAfterSeq(s, sep) {
				fmt.Printf("%q ", l)
			}
			for l := range bytes.SplitSeq(b, sb) {
				fmt.Printf("%q %t ", l, l == nil)
				if len(l) > 3 {
					break
				}
			}
			for l := range bytes.SplitAfterSeq(b, sb) {
				fmt.Printf("%q ", l)
			}
			fmt.Println()
		}
	}
	for _, p := range [][2]string{{"K", "\u212a"}, {"σς", "ΣΣ"}, {"ſ", "S"}, {"İ", "i"}, {"Ǆ", "ǅ"}, {"abc", "ABD"}, {"\xff", "\xfe"}, {"ß", "ẞ"}} {
		fmt.Println(strings.EqualFold(p[0], p[1]), bytes.EqualFold([]byte(p[0]), []byte(p[1])))
	}
}

func main() {
	testS1()
}
