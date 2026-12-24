package main

import "math"

type digestKey struct {
	id     int
	digest [32]byte
}

type splitKey struct {
	A [2]byte
	B [2]byte
}

type shortKey struct {
	A [1]byte
	B [3]byte
}

type pair struct {
	A int
	B string
}

type mixedKey struct {
	name  string
	words [2]string
	grid  [2][2]int
	pairs [2]pair
}

type emptyKey struct {
	none [0]byte
	id   int
}

func digestOf(i int) [32]byte {
	var d [32]byte
	d[0], d[1], d[31] = byte(i), byte(i>>8), byte(i>>4)
	return d
}

func byteArrayKeys() {
	m := make(map[[32]byte]int)
	for i := range 300 {
		m[digestOf(i)] = i
	}
	println("bytes len:", len(m))
	hits := 0
	for i := range 300 {
		if v, ok := m[digestOf(i)]; ok && v == i {
			hits++
		}
	}
	println("bytes hits:", hits)
	_, ok := m[digestOf(300)]
	println("bytes miss:", ok)

	// Overwriting an equal key keeps one entry.
	m[digestOf(7)] = 700
	println("bytes overwrite:", m[digestOf(7)], len(m))

	// The map holds its own copy of an array key.
	k := [32]byte{1, 2, 3}
	m[k] = 1
	k[0] = 9
	_, mutated := m[k]
	println("bytes mutated lookup:", mutated)
	println("bytes original lookup:", m[[32]byte{1, 2, 3}])
	m[k] = 2
	println("bytes after mutation:", m[[32]byte{1, 2, 3}], m[[32]byte{9, 2, 3}], len(m))

	delete(m, [32]byte{1, 2, 3})
	delete(m, [32]byte{1, 2, 3})
	_, deleted := m[[32]byte{1, 2, 3}]
	println("bytes deleted:", deleted, len(m))

	sum, count := 0, 0
	for key, v := range m {
		if m[key] != v {
			println("bytes range mismatch")
		}
		// A ranged key is a copy too.
		key[5] = 77
		sum += v
		count++
	}
	println("bytes range:", count, sum)
	_, ranged := m[digestOf(3)]
	println("bytes after range:", ranged, len(m))

	for i := range 300 {
		delete(m, digestOf(i))
	}
	println("bytes drained:", len(m))
}

func structKeys() {
	m := make(map[digestKey]string)
	for i := range 200 {
		m[digestKey{id: i % 3, digest: digestOf(i)}] = "v"
	}
	println("struct len:", len(m))
	hits := 0
	for i := range 200 {
		if _, ok := m[digestKey{id: i % 3, digest: digestOf(i)}]; ok {
			hits++
		}
	}
	println("struct hits:", hits)
	_, wrongID := m[digestKey{id: 1, digest: digestOf(0)}]
	_, wrongDigest := m[digestKey{id: 0, digest: digestOf(201)}]
	println("struct miss:", wrongID, wrongDigest)

	k := digestKey{id: 5, digest: [32]byte{4, 5, 6}}
	m[k] = "first"
	m[k] = "second"
	println("struct overwrite:", m[k], len(m))

	k.digest[0] = 8
	_, mutated := m[k]
	println("struct mutated lookup:", mutated)
	println("struct original lookup:", m[digestKey{id: 5, digest: [32]byte{4, 5, 6}}])
	m[k] = "third"
	println("struct after mutation:", m[digestKey{id: 5, digest: [32]byte{4, 5, 6}}], m[k], len(m))

	delete(m, k)
	_, deleted := m[k]
	println("struct deleted:", deleted, len(m))

	count := 0
	for key, v := range m {
		if m[key] != v {
			println("struct range mismatch")
		}
		key.digest[9] = 1
		count++
	}
	println("struct range:", count, len(m))
	println("struct after range:", m[digestKey{id: 5, digest: [32]byte{4, 5, 6}}])

	var zero digestKey
	_, hasZero := m[zero]
	m[zero] = "zero"
	println("struct zero:", hasZero, m[digestKey{}], len(m))
}

func boundaries() {
	// Field boundaries: the same bytes split differently are other keys.
	split := map[splitKey]int{}
	split[splitKey{A: [2]byte{1, 2}, B: [2]byte{3, 4}}] = 1
	split[splitKey{A: [2]byte{1, 0}, B: [2]byte{2, 3}}] = 2
	split[splitKey{A: [2]byte{0, 1}, B: [2]byte{2, 3}}] = 3
	println("split:", len(split), split[splitKey{[2]byte{1, 2}, [2]byte{3, 4}}],
		split[splitKey{[2]byte{1, 0}, [2]byte{2, 3}}], split[splitKey{[2]byte{0, 1}, [2]byte{2, 3}}])
	_, splitMiss := split[splitKey{[2]byte{1, 2}, [2]byte{4, 3}}]
	println("split miss:", splitMiss)

	short := map[shortKey]int{}
	short[shortKey{A: [1]byte{1}, B: [3]byte{2, 3, 4}}] = 1
	short[shortKey{A: [1]byte{12}, B: [3]byte{3, 4, 0}}] = 2
	println("short:", len(short), short[shortKey{[1]byte{1}, [3]byte{2, 3, 4}}],
		short[shortKey{[1]byte{12}, [3]byte{3, 4, 0}}])

	// Element boundaries: delimiters inside strings stay inside them.
	words := map[[2]string]int{}
	words[[2]string{"a,b", "c"}] = 1
	words[[2]string{"a", "b,c"}] = 2
	words[[2]string{"a|b", "c"}] = 3
	words[[2]string{"a", "b|c"}] = 4
	words[[2]string{"", "ab"}] = 5
	words[[2]string{"ab", ""}] = 6
	words[[2]string{"1:a", ""}] = 7
	words[[2]string{"", "1:a"}] = 8
	println("words:", len(words), words[[2]string{"a,b", "c"}], words[[2]string{"a", "b,c"}],
		words[[2]string{"a|b", "c"}], words[[2]string{"a", "b|c"}],
		words[[2]string{"", "ab"}], words[[2]string{"ab", ""}],
		words[[2]string{"1:a", ""}], words[[2]string{"", "1:a"}])
	_, wordsMiss := words[[2]string{"a,b,c", ""}]
	println("words miss:", wordsMiss)

	// Numbers and their digits: 1,23 is not 12,3.
	ints := map[[2]int]string{}
	ints[[2]int{1, 23}] = "a"
	ints[[2]int{12, 3}] = "b"
	ints[[2]int{-1, 23}] = "c"
	ints[[2]int{1, -23}] = "d"
	println("ints:", len(ints), ints[[2]int{1, 23}], ints[[2]int{12, 3}], ints[[2]int{-1, 23}], ints[[2]int{1, -23}])

	bools := map[[3]bool]int{}
	bools[[3]bool{true, false, true}] = 1
	bools[[3]bool{false, true, true}] = 2
	bools[[3]bool{}] = 3
	println("bools:", len(bools), bools[[3]bool{true, false, true}], bools[[3]bool{false, true, true}], bools[[3]bool{}])

	// Empty arrays are all equal.
	empty := map[[0]byte]int{}
	empty[[0]byte{}] = 1
	var none [0]byte
	empty[none] = 2
	println("empty bytes:", len(empty), empty[[0]byte{}])
	delete(empty, none)
	println("empty bytes deleted:", len(empty))

	emptyInts := map[[0]int]string{}
	emptyInts[[0]int{}] = "only"
	emptyInts[[0]int{}] = "again"
	println("empty ints:", len(emptyInts), emptyInts[[0]int{}])

	emptyField := map[emptyKey]int{}
	emptyField[emptyKey{id: 1}] = 1
	emptyField[emptyKey{id: 2}] = 2
	emptyField[emptyKey{id: 1}] = 3
	println("empty field:", len(emptyField), emptyField[emptyKey{id: 1}], emptyField[emptyKey{id: 2}])

	// An interface key keeps arrays of different types and lengths apart.
	anyKeys := map[any]int{}
	anyKeys[[2]byte{1, 2}] = 1
	anyKeys[[3]byte{1, 2, 0}] = 2
	anyKeys[[2]int{1, 2}] = 3
	anyKeys[[0]byte{}] = 4
	anyKeys[[0]int{}] = 5
	anyKeys["\x01\x02"] = 6
	anyKeys[[2]byte{1, 2}] = 7
	println("any keys:", len(anyKeys), anyKeys[[2]byte{1, 2}], anyKeys[[3]byte{1, 2, 0}],
		anyKeys[[2]int{1, 2}], anyKeys[[0]byte{}], anyKeys[[0]int{}], anyKeys["\x01\x02"])
}

func floats() {
	negZero := math.Copysign(0, -1)
	m := map[[2]float64]int{}
	m[[2]float64{negZero, 1}] = 1
	m[[2]float64{0, 1}] = 2
	println("zeros:", len(m), m[[2]float64{negZero, 1}], m[[2]float64{0, 1}])
	m[[2]float64{0.5, 1e300}] = 3
	m[[2]float64{math.Inf(1), math.Inf(-1)}] = 4
	println("floats:", len(m), m[[2]float64{0.5, 1e300}], m[[2]float64{math.Inf(1), math.Inf(-1)}])

	nan := math.NaN()
	n := map[[1]float64]int{}
	n[[1]float64{nan}] = 1
	n[[1]float64{nan}] = 2
	k := [1]float64{nan}
	n[k] = 3
	_, ok := n[k]
	println("nan:", len(n), ok)
	delete(n, k)
	println("nan after delete:", len(n))
	sum := 0
	for key, v := range n {
		if key[0] == key[0] {
			println("nan key is not nan")
		}
		sum += v
	}
	println("nan range:", sum)
	n[[1]float64{1}] = 10
	println("nan with number:", len(n), n[[1]float64{1}])
	clear(n)
	println("nan cleared:", len(n))

	// A NaN key that is not in an array equals no key either.
	f := map[float64]int{nan: 1}
	f[nan] = 2
	f[negZero] = 3
	f[0] = 4
	_, ok = f[nan]
	delete(f, nan)
	println("nan scalar:", len(f), f[nan], ok, f[negZero])
	nans, total := 0, 0
	for key, v := range f {
		if key != key {
			nans++
		}
		total += v
	}
	println("nan scalar range:", nans, total)
	clear(f)
	println("nan scalar cleared:", len(f))

	type point struct {
		at [2]float64
	}
	p := map[point]int{}
	p[point{at: [2]float64{nan, 1}}] = 1
	p[point{at: [2]float64{nan, 1}}] = 2
	p[point{at: [2]float64{negZero, 1}}] = 3
	p[point{at: [2]float64{0, 1}}] = 4
	_, nanFound := p[point{at: [2]float64{nan, 1}}]
	println("nan field:", len(p), nanFound, p[point{at: [2]float64{negZero, 1}}])
}

func composites() {
	grid := map[[2][2]int]string{}
	grid[[2][2]int{{1, 2}, {3, 4}}] = "a"
	grid[[2][2]int{{1, 2}, {4, 3}}] = "b"
	grid[[2][2]int{{12, 0}, {3, 4}}] = "c"
	grid[[2][2]int{{1, 2}, {3, 4}}] = "d"
	println("grid:", len(grid), grid[[2][2]int{{1, 2}, {3, 4}}], grid[[2][2]int{{1, 2}, {4, 3}}], grid[[2][2]int{{12, 0}, {3, 4}}])
	g := [2][2]int{{5, 6}, {7, 8}}
	grid[g] = "g"
	g[1][0] = 70
	_, mutated := grid[g]
	println("grid mutated:", mutated, grid[[2][2]int{{5, 6}, {7, 8}}])
	delete(grid, [2][2]int{{1, 2}, {3, 4}})
	println("grid deleted:", len(grid))

	pairs := map[[2]pair]int{}
	pairs[[2]pair{{1, "a"}, {2, "b"}}] = 1
	pairs[[2]pair{{1, "a"}, {2, "c"}}] = 2
	pairs[[2]pair{{2, "b"}, {1, "a"}}] = 3
	pairs[[2]pair{{1, "a"}, {2, "b"}}] = 4
	println("pairs:", len(pairs), pairs[[2]pair{{1, "a"}, {2, "b"}}], pairs[[2]pair{{1, "a"}, {2, "c"}}], pairs[[2]pair{{2, "b"}, {1, "a"}}])
	ps := [2]pair{{9, "x"}, {8, "y"}}
	pairs[ps] = 5
	ps[0].A = 90
	_, mutated = pairs[ps]
	println("pairs mutated:", mutated, pairs[[2]pair{{9, "x"}, {8, "y"}}])

	anon := map[[2]struct {
		A int
		B string
	}]int{}
	anon[[2]struct {
		A int
		B string
	}{{1, "a"}, {2, "b"}}] = 1
	anon[[2]struct {
		A int
		B string
	}{{1, "a"}, {2, "b"}}] = 2
	anon[[2]struct {
		A int
		B string
	}{{1, "a"}, {3, "b"}}] = 3
	println("anon:", len(anon), anon[[2]struct {
		A int
		B string
	}{{1, "a"}, {2, "b"}}])

	mixed := map[mixedKey]int{}
	key := mixedKey{name: "n", words: [2]string{"x", "y"}, grid: [2][2]int{{1, 2}, {3, 4}}, pairs: [2]pair{{1, "p"}, {2, "q"}}}
	mixed[key] = 1
	other := key
	other.pairs[1].B = "r"
	mixed[other] = 2
	third := key
	third.grid[0][1] = 20
	mixed[third] = 3
	mixed[key] = 4
	println("mixed:", len(mixed), mixed[key], mixed[other], mixed[third])

	// Pointer elements compare by identity.
	x, y := 1, 1
	ptrs := map[[2]*int]int{}
	ptrs[[2]*int{&x, &y}] = 1
	ptrs[[2]*int{&y, &x}] = 2
	ptrs[[2]*int{&x, nil}] = 3
	ptrs[[2]*int{&x, &y}] = 4
	x = 5
	println("ptrs:", len(ptrs), ptrs[[2]*int{&x, &y}], ptrs[[2]*int{&y, &x}], ptrs[[2]*int{&x, nil}], ptrs[[2]*int{}])
}

func interfaces() {
	m := map[[2]any]int{}
	m[[2]any{1, "a"}] = 1
	m[[2]any{"1", "a"}] = 2
	m[[2]any{int64(1), "a"}] = 3
	m[[2]any{nil, nil}] = 4
	m[[2]any{1, "a"}] = 5
	println("any:", len(m), m[[2]any{1, "a"}], m[[2]any{"1", "a"}], m[[2]any{int64(1), "a"}], m[[2]any{}])
	m[[2]any{[2]byte{1, 2}, pair{1, "a"}}] = 6
	println("any composite:", len(m), m[[2]any{[2]byte{1, 2}, pair{1, "a"}}])

	// A slice in an array of interfaces cannot be hashed.
	func() {
		defer func() {
			println("any insert recovered:", recover() != nil, len(m))
		}()
		m[[2]any{[]int{1}, "a"}] = 7
	}()
	func() {
		defer func() {
			println("any lookup recovered:", recover() != nil, len(m))
		}()
		_ = m[[2]any{1, map[string]int{}}]
	}()
	println("any intact:", len(m), m[[2]any{1, "a"}], m[[2]any{"1", "a"}])
}

func main() {
	byteArrayKeys()
	structKeys()
	boundaries()
	floats()
	composites()
	interfaces()
}
