// The slices functions edit, search and sort slices as Go does, in place where Go
// does, with its panics.
package main

import (
	"cmp"
	"fmt"
	"maps"
	"math"
	"runtime"
	"slices"
	"strings"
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

func d[S ~[]E, E any](s S) string { return fmt.Sprintf("%v len=%d nil=%t", s, len(s), s == nil) }

var nan = math.NaN()

func testBasic() {
	var n []int
	e := []int{}
	a := []int{3, 1, 2, 3, 1}
	fmt.Println(slices.Equal(n, e), slices.Equal(a, a), slices.Equal([]float64{nan}, []float64{nan}), slices.Equal([]float64{0}, []float64{math.Copysign(0, -1)}))
	fmt.Println(slices.Compare(n, e), slices.Compare([]int{1, 2}, []int{1}), slices.Compare([]int{1}, []int{1, 2}), slices.Compare([]int{2}, []int{1, 2}), slices.Compare([]float64{nan}, []float64{1}), slices.Compare([]float64{1}, []float64{nan}), slices.Compare([]float64{nan}, []float64{nan}), slices.Compare([]string{"a\xff"}, []string{"aé"}))
	fmt.Println(slices.CompareFunc(a, []string{"3", "1", "9"}, func(x int, s string) int { return strings.Compare(fmt.Sprint(x), s) }))
	fmt.Println(slices.EqualFunc(a, []string{"3"}, func(x int, s string) bool { return true }))
	fmt.Println(slices.Index(a, 1), slices.Index(a, 9), slices.Index([]float64{nan}, nan), slices.Index([]P{{"a", 1}, {"b", 2}}, P{"b", 2}), slices.Index([]any{1, "a", 1.0}, any(1.0)), slices.Index([][2]int{{1, 2}, {3, 4}}, [2]int{3, 4}), slices.Index([]complex128{1i, 2}, 2), slices.Index([]uint64{1 << 63}, 1<<63))
	fmt.Println(slices.IndexFunc(a, func(x int) bool { return x < 3 }), slices.Contains(a, 2), slices.ContainsFunc(n, func(int) bool { return true }))
	try("cmp unhash", func() { fmt.Println(slices.Index([]any{[]int{1}}, any([]int{1}))) })
	fmt.Println(d(slices.Clone(n)), d(slices.Clone(e)), d(slices.Clone(a)), cap(slices.Clone(a)) >= 5)
	fmt.Println(d(slices.Compact(n)), d(slices.Compact(e)), d(slices.Compact([]int{1, 1, 2, 2, 2, 1})), d(slices.Compact([]float64{nan, nan, 1, 1})))
	c := []P{{"a", 1}, {"A", 2}, {"b", 3}}
	c2 := slices.CompactFunc(c, func(x, y P) bool { return strings.EqualFold(x.N, y.N) })
	fmt.Println(c, c2, len(c2), cap(c2))
	fmt.Println(slices.Max(a), slices.Min(a), slices.Max([]float64{1, nan, 2}), slices.Min([]float64{1, nan, 2}), slices.Max([]string{"a", "é", "\xff"}), slices.Min([]float64{0, math.Copysign(0, -1)}))
	try("max", func() { slices.Max(n) })
	try("min", func() { slices.Min(n) })
	try("maxf", func() { slices.MaxFunc(n, cmp.Compare[int]) })
	try("minf", func() { slices.MinFunc(n, cmp.Compare[int]) })
	ps := []P{{"x", 2}, {"y", 5}, {"z", 5}, {"w", 2}}
	fmt.Println(slices.MaxFunc(ps, func(a, b P) int { return cmp.Compare(a.A, b.A) }), slices.MinFunc(ps, func(a, b P) int { return cmp.Compare(a.A, b.A) }))
	r := slices.Clone(a)
	slices.Reverse(r)
	fmt.Println(r)
	slices.Reverse(n)
	fmt.Println(d(slices.Concat[[]int]()), d(slices.Concat(n, n)), d(slices.Concat(e)), d(slices.Concat(a, n, r)), d(slices.Concat(MyS{1}, MyS{2})))
	fmt.Println(d(slices.Repeat(a[:2], 3)), d(slices.Repeat(a, 0)), d(slices.Repeat(n, 3)))
	try("rep-", func() { slices.Repeat(a, -1) })
	try("repo", func() { slices.Repeat(a, math.MaxInt64) })
	x := slices.Clip(make([]int, 2, 10))
	fmt.Println(len(x), cap(x), d(slices.Clip(n)))
	x = slices.Grow(n, 0)
	fmt.Println(d(x))
	x = slices.Grow(a, 10)
	fmt.Println(len(x), cap(x)-len(x) >= 10, d(slices.Grow(n, 5)))
	try("grow-", func() { slices.Grow(a, -1) })
	fmt.Println(slices.Equal(MyS{1}, MyS{1}), fmt.Sprintf("%T", slices.Clone(MyS{1})), fmt.Sprintf("%T", slices.Insert(MyS{1}, 0, 2)))
}

func testInsert() {
	var ni []int
	a := []int{1, 2, 3, 4}
	fmt.Println(d(slices.Insert(a, 2, 9, 8)), a, d(slices.Insert(ni, 0)), d(slices.Insert(ni, 0, 1)), d(slices.Insert(a, 4, 5)), d(slices.Insert(a, 0)))
	try("ins5", func() { slices.Insert(a, 5, 1) })
	try("ins5n", func() { slices.Insert(a, 5) })
	try("ins-1", func() { slices.Insert(a, -1, 1) })
	b := make([]int, 4, 10)
	copy(b, a)
	c := slices.Insert(b, 1, b[2:4]...)
	fmt.Println(b, c, b[:6])
	b = make([]int, 4, 10)
	copy(b, a)
	c = slices.Insert(b, 1, b[0:3]...)
	fmt.Println(b, c)
	b = make([]int, 4, 10)
	copy(b, a)
	c = slices.Insert(b, 0, b...)
	fmt.Println(b, c)
	b = make([]int, 4, 10)
	copy(b, a)
	c = slices.Insert(b, 2, b[2:4]...)
	fmt.Println(b, c)
	b = make([]int, 4, 10)
	copy(b, a)
	c = slices.Insert(b, 3, b[0:1]...)
	fmt.Println(b, c)
	dl := []int{0, 1, 2, 3, 4, 5}
	e := slices.Delete(dl, 1, 3)
	fmt.Println(dl, e, len(e), cap(e))
	fmt.Println(slices.Delete(dl, 2, 2), dl)
	try("del", func() { slices.Delete(dl, 3, 2) })
	try("del2", func() { slices.Delete(dl, 0, 7) })
	try("del3", func() { slices.Delete(dl, -1, 2) })
	try("del4", func() { slices.Delete(dl, 7, 7) })
	try("del5", func() { fmt.Println(d(slices.Delete(ni, 0, 0))) })
	ps := []*P{{"a", 1}, {"b", 2}, {"c", 3}}
	ps2 := slices.DeleteFunc(ps, func(p *P) bool { return p.A == 2 })
	fmt.Println(len(ps2), ps[2] == nil, ps2[1].N)
	vs := []P{{"a", 1}, {"b", 2}, {"c", 3}}
	vs2 := slices.DeleteFunc(vs, func(p P) bool { return p.A < 3 })
	fmt.Println(vs, vs2, d(slices.DeleteFunc(ni, func(int) bool { return true })))
	rp := []int{0, 1, 2, 3, 4, 5}
	fmt.Println(slices.Replace(rp, 1, 3, 9), rp)
	rp = []int{0, 1, 2, 3, 4, 5}
	fmt.Println(slices.Replace(rp, 1, 3, 9, 8, 7, 6), rp)
	rp = append(make([]int, 0, 20), 0, 1, 2, 3, 4, 5)
	fmt.Println(slices.Replace(rp, 1, 2, rp[2:5]...), rp)
	rp = append(make([]int, 0, 20), 0, 1, 2, 3, 4, 5)
	fmt.Println(slices.Replace(rp, 1, 1, rp[0:3]...), rp)
	rp = append(make([]int, 0, 20), 0, 1, 2, 3, 4, 5)
	fmt.Println(slices.Replace(rp, 2, 4, rp[1:3]...), slices.Replace(rp, 0, 6), rp)
	rp = append(make([]int, 0, 20), 0, 1, 2, 3, 4, 5)
	fmt.Println(slices.Replace(rp, 2, 3, rp[1:5]...), rp)
	try("repl", func() { slices.Replace(rp, 3, 2) })
	try("repl2", func() { slices.Replace(rp, 3, 9, 1) })
	try("repl3", func() { slices.Replace(rp, 9, 9) })
	bs := []byte("hello")
	fmt.Printf("%s %s\n", slices.Insert(bs, 1, 'X', 'Y'), slices.Replace(bs, 0, 2, []byte("ZZZZ")...))
	st := []P{{"a", 1}, {"b", 2}}
	in := slices.Insert(st, 1, P{"n", 0})
	in[0].A = 50
	fmt.Println(st, in)
	cl := slices.Clone(st)
	cl[0].A = 7
	fmt.Println(st, cl)
}

func testSort() {
	var ni []int
	f := []float64{3, nan, -1, math.Inf(1), nan, math.Inf(-1), 0}
	fmt.Println(slices.IsSorted(f))
	slices.Sort(f)
	fmt.Println(f, slices.IsSorted(f))
	i, ok := slices.BinarySearch(f, nan)
	fmt.Println(i, ok)
	i, ok = slices.BinarySearch(f, 0.5)
	fmt.Println(i, ok)
	s := []string{"b", "a", "\xff", "é", "ab", ""}
	slices.Sort(s)
	fmt.Printf("%q\n", s)
	u := []uint64{1 << 63, 5, 1<<64 - 1, 0}
	slices.Sort(u)
	fmt.Println(u, slices.Max(u), slices.Min(u))
	i64 := []int64{math.MinInt64, 5, math.MaxInt64, -1}
	slices.Sort(i64)
	fmt.Println(i64)
	ps := []P{{"x", 2}, {"y", 5}, {"z", 5}, {"w", 2}, {"q", 1}}
	slices.SortStableFunc(ps, func(a, b P) int { return cmp.Compare(b.A, a.A) })
	fmt.Println(ps, slices.IsSortedFunc(ps, func(a, b P) int { return cmp.Compare(b.A, a.A) }))
	i, ok = slices.BinarySearchFunc(ps, 2, func(p P, k int) int { return cmp.Compare(k, p.A) })
	fmt.Println(i, ok)
	i, ok = slices.BinarySearch(ni, 2)
	fmt.Println(i, ok)
	i, ok = slices.BinarySearch([]int{1, 2, 2, 2, 3}, 2)
	fmt.Println(i, ok)
	fmt.Println(slices.Sorted(maps.Keys(map[string]int{"b": 1, "a": 2})), slices.SortedFunc(slices.Values([]int{1, 3, 2}), func(a, b int) int { return b - a }), slices.SortedStableFunc(slices.Values(ps), func(a, b P) int { return 0 }))
	fmt.Println(d(slices.Sorted(slices.Values(ni))), d(slices.Collect(slices.Values([]int{}))), d(slices.AppendSeq([]int{1}, slices.Values([]int{2, 3}))), d(slices.AppendSeq(ni, slices.Values(ni))))
}

func main() {
	testBasic()
	testInsert()
	testSort()
}
