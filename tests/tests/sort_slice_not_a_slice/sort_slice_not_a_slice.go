// Slice of package sort panics for a value that is no slice, and accepts a nil
// slice.
package main

import (
	"fmt"
	"sort"
)

type st struct{ a int }

type ints []int

func try(name string, f func()) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Println(name, "PANIC", r)
		}
	}()
	f()
}

func main() {
	less := func(i, j int) bool { return false }
	for i, x := range []any{5, nil, "s", 1.5, st{}, &st{}, map[int]int{}, func() {}, make(chan int), true, uint8(3), struct{}{}} {
		try(fmt.Sprint(i), func() { sort.Slice(x, less) })
	}
	sort.Slice([]int(nil), less)
	sort.Slice(ints(nil), less)
	sort.Slice([]int{}, less)
	s := ints{3, 1, 2}
	sort.Slice(s, func(i, j int) bool { return s[i] < s[j] })
	fmt.Println(s)
}
