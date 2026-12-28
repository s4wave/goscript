package main

type node struct {
	value  int64
	next   *node
	counts [3]int
}

func same(p *int64) *int64 { return p }

func pair(p *int64) (*int64, bool) { return p, p != nil }

// last returns what step gives for the first element, which may be nil.
func last[T any](values []T, step func(*T) *T) *T {
	p := &values[0]
	p = step(p)
	return p
}

func main() {
	// The address of an element, a variable or a field is never nil, but the
	// variable that starts with it may be assigned a pointer that is.
	values := []int64{1, 2, 3}
	p := &values[0]
	p = same(&values[1])
	println("element:", *p)
	p = same(nil)
	println("element nil:", p == nil)

	x := 5
	px := &x
	*px = 6
	px = func() *int { return nil }()
	println("variable:", x, px == nil)

	n := node{value: 1}
	field := &n.value
	field = same(field)
	*field = 7
	println("field:", n.value)
	count, y := &n.counts[2], 3
	*count = y
	println("array element:", n.counts[2])
	count = nil
	println("array element nil:", count == nil)

	fresh := new(int)
	fresh = nil
	println("new:", fresh == nil)
	list := &[]string{"a"}
	list = nil
	println("literal:", list == nil)

	// Loops, tuples, closures and generic functions reassign in the same way.
	for p := &values[0]; p != nil; p = same(nil) {
		println("loop:", *p)
	}
	for i, p := 0, &values[2]; p != nil; i, p = i+1, same(nil) {
		println("loop of two:", i, *p)
	}
	for p, ok := pair(&values[1]); ok; p, ok = pair(nil) {
		println("loop of a tuple:", *p)
	}
	q, ok := &values[2], false
	q, ok = pair(nil)
	println("tuple:", q == nil, ok)
	a, b := &values[0], &values[1]
	a, b = b, a
	println("swap:", *a, *b)
	reset := func() { a = nil }
	reset()
	println("closure:", a == nil)
	pointer := &b
	*pointer = same(nil)
	println("through a pointer:", b == nil)
	println("generic:", last(values, same) == &values[0], last(values, func(*int64) *int64 { return nil }) == nil)
	if p := &values[0]; p != nil {
		p = same(nil)
		println("if:", p == nil)
	}
}
