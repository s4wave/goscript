package main

import "reflect"

// span returns a struct of a type declared in it, and whether prev, which
// an earlier call returned, has that type as a value or a pointer.
func span(n int, prev any) (any, bool, bool) {
	type spanning struct {
		N int
	}
	_, isValue := prev.(spanning)
	_, isPointer := prev.(*spanning)
	if n%2 == 0 {
		return &spanning{N: n}, isValue, isPointer
	}
	return spanning{N: n}, isValue, isPointer
}

// nested returns the values of its recursive calls that have its local type.
func nested(depth int) []any {
	type level struct {
		Depth int
	}
	if depth == 0 {
		return []any{level{}}
	}
	list := append(nested(depth-1), level{Depth: depth})
	count := 0
	for _, v := range list {
		switch v := v.(type) {
		case level:
			count += v.Depth + 1
		}
	}
	println("depth", depth, count)
	return list
}

func main() {
	// Every call has the same type.
	var prev any
	for n := range 5 {
		next, isValue, isPointer := span(n, prev)
		println(n, isValue, isPointer, reflect.TypeOf(next).String())
		prev = next
	}

	// Values of the type of different calls are equal, and keys of a map.
	one, _, _ := span(1, nil)
	again, _, _ := span(1, nil)
	other, _, _ := span(3, nil)
	println(one == again, one == other)
	counts := map[any]int{one: 1}
	counts[again]++
	counts[other]++
	println(len(counts), counts[one])
	nested(3)
}
