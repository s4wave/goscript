// The slices and maps functions make and collect iterators and copy maps as Go
// does.
package main

import (
	"cmp"
	"fmt"
	"iter"
	"maps"
	"math"
	"runtime"
	"slices"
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

type P struct {
	N string
	A int
}
type MyS []int
type MyM map[string]int

func d[S ~[]E, E any](s S) string { return fmt.Sprintf("%v len=%d nil=%t", s, len(s), s == nil) }

var nan = math.NaN()

func testIter() {
	var ni []int
	a := []int{1, 2, 3, 4, 5}
	for i, v := range slices.All(a) {
		if i == 2 {
			continue
		}
		if i == 4 {
			break
		}
		fmt.Print(i, v, " ")
	}
	for i, v := range slices.Backward(a) {
		fmt.Print(i, v, " ")
	}
	for c := range slices.Chunk(a, 2) {
		fmt.Print(c, len(c), cap(c), " ")
	}
	for c := range slices.Chunk(ni, 2) {
		fmt.Print("no", c)
	}
	fmt.Println()
	try("chunk0", func() { slices.Chunk(a, 0) })
	next, stop := iter.Pull(slices.Values(a))
	fmt.Println(next())
	fmt.Println(next())
	stop()
	fmt.Println(next())
	ps := []P{{"a", 1}, {"b", 2}}
	for _, p := range slices.All(ps) {
		p.A = 9
	}
	for p := range slices.Values(ps) {
		p.A = 9
	}
	fmt.Println(ps)
	for i := range slices.All(a) {
		a[4] = 100
		if i == 4 {
			fmt.Println(a[i])
		}
	}
	cc := slices.Collect(slices.Chunk(a, 3))
	fmt.Println(cc, len(cc))
	cc[0][0] = 77
	fmt.Println(a)
}

func testMaps() {
	var n map[string]int
	e := map[string]int{}
	m := map[string]int{"a": 1, "b": 2, "c": 3}
	fmt.Println(maps.Clone(n) == nil, maps.Clone(e) == nil, maps.Clone(m), maps.Equal(n, e), maps.Equal(m, maps.Clone(m)), maps.Equal(m, e))
	fmt.Println(maps.Equal(map[int]float64{1: nan}, map[int]float64{1: nan}), maps.Equal(map[float64]int{nan: 1}, map[float64]int{nan: 1}))
	c := maps.Clone(m)
	c["a"] = 9
	delete(c, "b")
	fmt.Println(m, c)
	fmt.Println(maps.EqualFunc(m, map[string]string{"a": "1", "b": "2", "c": "3"}, func(x int, s string) bool { return fmt.Sprint(x) == s }))
	maps.Copy(c, map[string]int{"z": 26, "a": 0})
	fmt.Println(c)
	maps.Copy(n, e)
	try("copynil", func() { maps.Copy(n, m) })
	maps.DeleteFunc(c, func(k string, v int) bool { return v == 0 || k == "z" })
	maps.DeleteFunc(n, func(k string, v int) bool { return true })
	fmt.Println(c)
	fmt.Println(slices.Sorted(maps.Keys(m)), slices.Sorted(maps.Values(m)), len(slices.Collect(maps.Keys(n))))
	fmt.Println(maps.Collect(slices.All([]string{"x", "y"})), maps.Collect(maps.All(n)) == nil)
	maps.Insert(e, maps.All(m))
	fmt.Println(e)
	try("insnil", func() { maps.Insert(n, maps.All(m)) })
	k := map[P]P{{"a", 1}: {"b", 2}}
	k2 := maps.Clone(k)
	k2[P{"a", 1}] = P{"c", 3}
	fmt.Println(k, k2, maps.Equal(k, map[P]P{{"a", 1}: {"b", 2}}))
	ki := map[any][]int{1: {1}, "a": {2}, [2]int{1, 2}: {3}}
	k3 := maps.Clone(ki)
	k3["a"][0] = 5
	fmt.Println(ki["a"], k3[[2]int{1, 2}], len(k3))
	fmt.Println(maps.EqualFunc(ki, k3, func(a, b []int) bool { return slices.Equal(a, b) }))
	var mm MyM = maps.Clone(MyM{"q": 1})
	fmt.Printf("%T %v\n", mm, mm)
	for k, v := range maps.All(m) {
		if k == "a" {
			delete(m, "b")
			delete(m, "c")
		}
		_ = v
	}
	mu := map[uint64]int64{1 << 63: -1}
	fmt.Println(maps.Clone(mu), slices.Collect(maps.Keys(mu)), maps.Equal(mu, map[uint64]int64{1 << 63: -1}))
	for k := range maps.Keys(map[string]int{"only": 1}) {
		fmt.Println(k)
	}
	ks := slices.SortedFunc(maps.Keys(k), func(a, b P) int { return cmp.Compare(a.A, b.A) })
	fmt.Println(ks)
}

func main() {
	testIter()
	testMaps()
}
