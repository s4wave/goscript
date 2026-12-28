package main

func Filter[S ~[]E, E any](coll S, keep func(E) bool) S {
	out := make(S, 0, len(coll))
	for _, v := range coll {
		if keep(v) {
			out = append(out, v)
		}
	}
	return out
}

func Reverse[S ~[]E, E any](coll S) S {
	out := make(S, len(coll))
	for i, v := range coll {
		out[len(coll)-1-i] = v
	}
	return out
}

func Concat[S ~[]E, E any](colls ...S) S {
	size := 0
	for _, c := range colls {
		size += len(c)
	}
	out := make(S, 0, size)
	for _, c := range colls {
		out = append(out, c...)
	}
	return out
}

func Index[M ~map[K]V, K comparable, V any](keys []K, val V) M {
	m := make(M, len(keys))
	for _, k := range keys {
		m[k] = val
	}
	return m
}

func Buffered[C ~chan E, E any](n int) C {
	return make(C, n)
}

// Changed returns the entries of m that differ in from, or nil if none do.
func Changed[M ~map[K]V, K, V comparable](m, from M) M {
	var changed M
	for k, v := range m {
		if from[k] != v {
			if changed == nil {
				changed = M{}
			}
			changed[k] = v
		}
	}
	return changed
}

func Literals[M ~map[K]V, S ~[]V, K comparable, V any](key K, val V) (S, S, M) {
	return S{}, S{val, val}, M{key: val}
}

type Names []string

type Counts map[string]int

func main() {
	evens := Filter([]int{1, 2, 3, 4, 5, 6}, func(v int) bool { return v%2 == 0 })
	println(len(evens), cap(evens), evens[0], evens[1], evens[2])

	names := Reverse(Names{"a", "b", "c"})
	println(len(names), names[0], names[1], names[2])

	all := Concat(Names{"x"}, Names{"y", "z"})
	println(len(all), cap(all), all[0], all[2])

	counts := Index[Counts]([]string{"p", "q"}, 7)
	println(len(counts), counts["p"], counts["q"])

	changed := Changed(counts, Counts{"p": 7})
	println(len(changed), changed["q"], Changed(counts, counts) == nil)

	empty, pair, single := Literals[Counts, []int]("k", 5)
	println(empty == nil, len(empty), len(pair), pair[1], single["k"])

	ch := Buffered[chan int](2)
	ch <- 4
	println(len(ch), cap(ch), <-ch)
}
