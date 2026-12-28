// The strings and bytes functions keep nil slices, share memory and panic as Go
// does, and can be used as values.
package main

import (
	"bytes"
	"fmt"
	"math"
	"runtime"
	"strings"
	"unicode"
	"unicode/utf8"
)

func try(name string, f func()) {
	defer func() {
		r := recover()
		if r == nil {
			return
		}
		k := "other"
		if _, ok := r.(runtime.Error); ok {
			k = "runtime"
		} else if _, ok := r.(error); ok {
			k = "error"
		} else if _, ok := r.(string); ok {
			k = "string"
		}
		fmt.Println(name, "PANIC", k, r)
	}()
	f()
}

func isB(r rune) bool { return r == 'b' || r == 'X' || r == '本' || r == utf8.RuneError }

func bq(b []byte) string { return fmt.Sprintf("%q/%t", b, b == nil) }
func bqs(b [][]byte) string {
	s := fmt.Sprintf("nil=%t len=%d", b == nil, len(b))
	for _, x := range b {
		s += fmt.Sprintf(" %q:%d:%t", x, len(x), x == nil)
	}
	return s
}

func testNil() {
	var n []byte
	e := []byte{}
	fmt.Println(bq(bytes.ToUpper(n)), bq(bytes.ToLower(e)), bq(bytes.TrimSpace(n)), bq(bytes.TrimSpace(e)), bq(bytes.Clone(n)), bq(bytes.Clone(e)), bq(bytes.Trim(n, "a")), bq(bytes.Trim(e, "a")), bq(bytes.Repeat(n, 3)), bq(bytes.Repeat(e, 3)), bq(bytes.Map(func(r rune) rune { return r }, n)))
	fmt.Println(bqs(bytes.Split(n, n)), bqs(bytes.Split(n, []byte("a"))), bqs(bytes.Split(e, []byte("a"))), bqs(bytes.Fields(n)), bqs(bytes.SplitN(e, n, 0)))
	fmt.Println(bq(bytes.Join(nil, n)), bq(bytes.Join([][]byte{n}, n)), bq(bytes.Join([][]byte{n, n}, []byte("-"))), bq(bytes.Join([][]byte{}, n)), bq(bytes.Replace(n, n, []byte("x"), -1)), bq(bytes.ReplaceAll(n, []byte("a"), n)))
	fmt.Println(bytes.Equal(n, e), bytes.Compare(n, e), bytes.Index(n, e), bytes.Contains(n, n), bytes.HasPrefix(n, n), bytes.Count(n, n), bq(bytes.TrimPrefix(n, e)), bytes.Runes(n) == nil, len(bytes.Runes(n)))
	a, b, ok := bytes.Cut(n, []byte("a"))
	fmt.Println(bq(a), bq(b), ok)
	a, b, ok = bytes.Cut([]byte("a"), []byte("a"))
	fmt.Println(bq(a), bq(b), ok)
	fmt.Println(strings.Fields("") == nil, strings.Split("", "a") == nil, len(strings.Split("", "")), strings.Join(nil, ","), strings.Join([]string{"a"}, ","), strings.SplitN("a", "", 0) == nil, strings.FieldsFunc("", isB) == nil)
	c := bytes.Clone([]byte("abc"))
	fmt.Println(len(c), cap(c) >= 3)
	x := []byte("a,b,c")
	parts := bytes.Split(x, []byte(","))
	parts[0] = append(parts[0], 'Z')
	fmt.Println(string(x), string(parts[0]))
	parts[1][0] = 'Q'
	fmt.Println(string(x))
	x = []byte(" ab cd ")
	f := bytes.Fields(x)
	f[0] = append(f[0], 'Z')
	fmt.Printf("%q %q\n", x, f)
	y := bytes.TrimSpace(x)
	y[0] = 'z'
	fmt.Printf("%q %d\n", x, cap(y))
	z := bytes.ReplaceAll(x, []byte("nope"), nil)
	z[1] = 'w'
	fmt.Printf("%q\n", x)
	u := bytes.ToUpper([]byte("ABC"))
	v := []byte("ABC")
	u2 := bytes.ToUpper(v)
	u2[0] = 'x'
	fmt.Println(string(u), string(v))
	try("title", func() { fmt.Println(string(bytes.Title(nil))) })
}

func testPanics() {
	try("rep", func() { strings.Repeat("a", -1) })
	try("rep2", func() { strings.Repeat("ab", math.MaxInt64) })
	try("rep3", func() { strings.Repeat("", math.MaxInt64); fmt.Println("ok") })
	try("rep5", func() { bytes.Repeat([]byte("a"), -1) })
	try("rep6", func() { bytes.Repeat([]byte("ab"), math.MaxInt64) })
	try("rep7", func() { fmt.Println(bq(bytes.Repeat([]byte("ab"), 0)), bq(bytes.Repeat([]byte("ab"), 3))) })
	try("nr", func() { strings.NewReplacer("a") })
	try("grow", func() { var b strings.Builder; b.Grow(-1) })
	try("bgrow", func() { var b bytes.Buffer; b.Grow(-1) })
	try("trunc", func() { b := bytes.NewBufferString("abc"); b.Truncate(4) })
	try("trunc2", func() { b := bytes.NewBufferString("abc"); b.Truncate(-1) })
	try("copy", func() { var b strings.Builder; b.WriteByte('a'); c := b; c.WriteByte('b') })
	try("copy2", func() {
		var b strings.Builder
		b.WriteByte('a')
		c := b
		fmt.Println(c.Len(), c.String())
		c.Reset()
		c.WriteByte('q')
		fmt.Println(c.String())
	})
	try("idxnil", func() { strings.IndexFunc("abc", nil) })
	try("mapnil", func() { strings.Map(nil, "abc") })
}

func testFuncValues() {
	type tf func(string, func(rune) bool) string
	for _, f := range []tf{strings.TrimFunc, strings.TrimLeftFunc} {
		fmt.Println(f("XaX", isB))
	}
	m := map[string]func(string, string) bool{"p": strings.HasPrefix, "s": strings.HasSuffix, "c": strings.Contains}
	fmt.Println(m["p"]("ab", "a"), m["s"]("ab", "b"), m["c"]("ab", "z"))
	g := strings.Split
	fmt.Println(g("a b", " "))
	h := []func([]byte) []byte{bytes.ToUpper, bytes.TrimSpace, bytes.Clone}
	for _, x := range h {
		fmt.Printf("%q\n", x([]byte(" ab ")))
	}
	var red func([]byte, []byte) int = bytes.Compare
	fmt.Println(red([]byte("a"), []byte("b")))
	sf := strings.IndexFunc
	fmt.Println(sf("abc", isB))
	fmt.Println(strings.Map(unicode.ToUpper, "abc"), strings.FieldsFunc("a1b2", unicode.IsDigit), strings.TrimFunc("12ab3", unicode.IsNumber), strings.IndexFunc("ab C", unicode.IsUpper))
	type MyS string
	type MyB []byte
	fmt.Println(strings.ToUpper(string(MyS("abc"))), string(bytes.ToUpper(MyB("abc"))), bytes.Equal(MyB("a"), []byte("a")), strings.Join(strings.Fields(" a  b "), "-"))
}

func main() {
	testNil()
	testPanics()
	testFuncValues()
}
