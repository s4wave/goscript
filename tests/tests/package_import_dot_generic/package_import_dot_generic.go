// Generic functions of packages imported with a dot, and ones instantiated
// explicitly, work as inferred calls through the package name do.
package main

import (
	"fmt"
	"maps"
	"slices"
	. "slices"
)

type names []string

type counts map[string]int

func main() {
	// Dot imported generic functions infer their types.
	a := []int{3, 1, 2}
	Sort(a)
	fmt.Println(a, Contains(a, 2), Index(a, 3), Max(a), Reversed(a))
	SortFunc(a, func(x, y int) int { return y - x })
	fmt.Println(a, IndexFunc(a, func(x int) bool { return x < 3 }))
	g := Grow([]int(nil), 4)
	fmt.Println(len(g), cap(g) >= 4)

	// So do explicit instantiations, called or used as values.
	n := slices.Clone[names](names{"b", "a"})
	slices.Sort[names](n)
	fmt.Println(n, slices.Equal[names](n, names{"a", "b"}))
	m := Copied(counts{"a": 1})
	fmt.Println(m, len(Sorted(maps.Keys(m))))
	max, eq := slices.Max[[]int], slices.Equal[[]string]
	fmt.Println(max(a), eq(n, []string{"a", "b"}))
}

// Reversed calls a dot imported function from a generic one.
func Reversed[S ~[]E, E any](s S) S {
	r := slices.Clone(s)
	Reverse(r)
	return r
}

// Copied calls an explicit instantiation with a type parameter.
func Copied[M ~map[K]V, K comparable, V any](m M) M {
	c := make(M)
	maps.Copy[M](c, m)
	return c
}
