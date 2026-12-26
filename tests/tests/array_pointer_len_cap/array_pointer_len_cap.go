package main

func sum(values *[4]int) int {
	out := len(values) + cap(values)
	for i := range len(values) {
		out += values[i]
	}
	return out
}

func main() {
	values := &[4]int{1, 2, 3, 4}
	println(sum(values))
	constants()
}

type ring [3]string

type holder struct{ r *ring }

func (r ring) size() int { return len(r) }

var calls int

func makeRing() ring {
	calls++
	return ring{"a", "bc"}
}

// constants reads lengths that Go computes without the operand, and lengths
// whose operand has a call, which Go makes.
func constants() {
	var none *ring
	var h *holder
	println(len(none), cap(none), len(*none), len(h.r), len([2][5]int{}[1]))
	println(len(makeRing()), cap(makeRing()))
	println(len(makeRing()[1]), makeRing().size())
	println(calls)
	var boxed any = len(none)
	n, ok := boxed.(int)
	println(n, ok, uint64(len(none))<<40, int64(cap(none))-4, float64(len(none))/2)
	const text = "h\u00e9llo"
	const size = len(text) + len(ring{})
	println(size, len(text), len("\xff\x00"), -len(text)%4)
	var counts [len(ring{}) * 2]int
	for i := range 20 {
		counts[i%len(counts)] += len(counts) - i
	}
	println(counts[0], counts[5], len(counts[1:]))
	switch len(counts) {
	case 6:
		println("six")
	}
}
