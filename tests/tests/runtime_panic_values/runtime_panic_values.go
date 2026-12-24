package main

import (
	"errors"
	"fmt"
	"runtime"
	"strings"
)

func try(name string, f func()) {
	defer func() {
		if r := recover(); r != nil {
			_, isRt := r.(runtime.Error)
			fmt.Printf("%s: panic %v rt=%v\n", name, r, isRt)
		}
	}()
	f()
}

type T struct {
	a [3]int
	m map[string]int
	p *int
	s []int
}

type closer interface{ Close() }

type named struct{ name string }

func (n named) Close() { fmt.Println(n.name) }

func idx(i int) int { return i }

func main() {
	var arr [3]int
	s := []int{1, 2, 3}
	var np *T
	var ni interface{ M() }
	var e any = "str"
	z := 0
	try("idx", func() { _ = s[idx(3)] })
	try("idxneg", func() { _ = s[idx(-1)] })
	try("arr", func() { _ = arr[idx(5)] })
	try("arrset", func() { arr[idx(5)] = 1 })
	try("slice1", func() { _ = s[idx(2):idx(1)] })
	try("slice2", func() { _ = s[:idx(9)] })
	try("slice3", func() { _ = s[idx(9):] })
	try("slice4", func() { _ = s[1:2:idx(9)] })
	try("slice5", func() { _ = s[idx(3):2:3] })
	try("str", func() { _ = "abc"[idx(3)] })
	try("strslice", func() { _ = "abc"[idx(4):] })
	try("strslice2", func() { _ = "abc"[idx(2):idx(1)] })
	try("nilptr", func() { _ = np.a })
	try("nilptrset", func() { np.p = nil })
	try("nilif", func() { ni.M() })
	try("div", func() { _ = 1 / z })
	try("mod", func() { _ = 1 % z })
	try("assert", func() { _ = e.(int) })
	try("assert2", func() { _ = e.(interface{ Foo() }) })
	try("assertnil", func() { var x any; _ = x.(int) })
	try("assertnil2", func() { var x any; _ = x.(fmt.Stringer) })
	try("makeneg", func() { _ = make([]int, idx(-1)) })
	try("makecap", func() { _ = make([]int, 2, idx(1)) })
	try("makechan", func() { _ = make(chan int, idx(-1)) })
	try("closenil", func() { var c chan int; close(c) })
	try("close2", func() { c := make(chan int); close(c); close(c) })
	try("sendclosed", func() { c := make(chan int, 1); close(c); c <- 1 })
	try("arrconv", func() { _ = [4]int(s) })
	try("arrptrconv", func() { _ = (*[4]int)(s) })
	try("maphash", func() { m := map[any]int{}; m[[]int{1}] = 2 })
	try("maphash2", func() { m := map[any]int{}; _ = m[map[int]int{}] })
	try("ifcmp", func() { var a, b any = []int{1}, []int{1}; fmt.Println(a == b) })
	try("ifcmp2", func() { var a, b any = T{}, T{}; fmt.Println(a == b) })
	try("ifcmp3", func() { var a, b any = []int{1}, 1; fmt.Println(a == b) })
	try("shift", func() { n := -1; _ = 1 << n })
	try("nilfunc", func() { var f func(); f() })
	try("clear", func() { var m map[int]int; clear(m); delete(m, 1); fmt.Println(len(m), m[3]) })
	try("custom", func() { panic(fmt.Errorf("x %w", errors.New("y"))) })
	try("nilmapstruct", func() { var x T; x.m["a"]++ })
	try("repeatneg", func() { strings.Repeat("x", idx(-1)) })
	var u uint = 5
	var u64 uint64 = 5
	var up uintptr = 1
	fmt.Println(-u == ^uint(4), -u64, -up == ^uintptr(0))
	var quad [4]int
	bi := 300
	b := byte(bi)
	func() {
		defer func() { fmt.Println(recover()) }()
		quad[b]++
	}()
	func() {
		defer func() { fmt.Println(recover()) }()
		p := &quad
		p[bi] = 1
	}()
	func() {
		defer func() { fmt.Println(recover()) }()
		m := [2][2]int{}
		m[bi-299][bi] = 1
	}()
	func() {
		defer func() { fmt.Println(recover(), quad) }()
		quad[bi], quad[0] = 1, 2
	}()
	func() {
		defer func() { r := recover(); _, ok := r.(*runtime.TypeAssertionError); fmt.Println(r, ok) }()
		var c closer
		_ = c.(fmt.Stringer)
	}()
	func() {
		defer func() { r := recover(); _, ok := r.(*runtime.PanicNilError); fmt.Println(r, ok) }()
		panic(nil)
	}()
	func() {
		defer func() { fmt.Println(recover()) }()
		var c any = named{}
		_ = c.(*named)
	}()
	func() {
		defer func() { fmt.Println(recover()) }()
		var c closer = named{}
		_ = c.(interface {
			Aaa()
			Close()
		})
	}()
}
