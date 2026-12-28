// Variables that hold a function, reader or writer, whose zero value is nil, are
// passed to the functions and methods of the standard library.
package main

import (
	"bytes"
	"fmt"
	"io"
	"os"
	"sort"
	"strings"
	"sync"
)

func try(name string, f func()) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Println(name, "PANIC", r)
		}
	}()
	f()
}

func main() {
	var f func(int) bool
	fmt.Println(sort.Search(0, f))
	try("search", func() { sort.Search(1, f) })
	f = func(i int) bool { return i >= 3 }
	fmt.Println(sort.Search(9, f))
	var g func(int) int = func(i int) int { return 4 - i }
	fmt.Println(sort.Find(9, g))
	var w io.Writer = os.Stdout
	strings.NewReader("a\n").WriteTo(w)
	bytes.NewReader([]byte("b\n")).WriteTo(w)
	bytes.NewBufferString("c\n").WriteTo(w)
	strings.NewReplacer("a", "b").WriteString(w, "aa\n")
	var r io.Reader = strings.NewReader("zz")
	var b bytes.Buffer
	fmt.Println(b.ReadFrom(r))
	var m sync.Map
	m.Store(1, 2)
	var rf func(k, v any) bool = func(k, v any) bool { fmt.Println(k, v); return true }
	m.Range(rf)
	var wg sync.WaitGroup
	var gf func() = func() { fmt.Println("go") }
	wg.Go(gf)
	wg.Wait()
	var once sync.Once
	once.Do(gf)
	mw := strings.NewReader("m\n").WriteTo
	mw(w)
	c := bytes.Clone(b.Bytes())
	fmt.Println(string(c))
}
