package main

// color is a struct value held in interfaces and maps.
type color struct {
	red, alpha int
}

func (c color) opacity() int { return c.alpha }

// opaque is implemented by color.
type opaque interface {
	opacity() int
}

// box holds a struct value in a field.
type box struct {
	c color
}

// global is assigned from comma-ok reads.
var global color

// unbox returns the value that v holds, which the caller may change.
func unbox(v opaque) color {
	if c, ok := v.(color); ok {
		return c
	}
	return color{}
}

// lookup returns the value of m for key, which the caller may change.
func lookup(m map[string]color, key string) (color, bool) {
	c, ok := m[key]
	return c, ok
}

// genericBox holds a value of a type parameter in a field.
type genericBox[T any] struct {
	v T
}

// convert returns the value that v holds as a T, which the caller may change.
func convert[T any](v any) T {
	t, _ := v.(T)
	return t
}

// convertAssign assigns a comma-ok read into an existing variable of type T.
func convertAssign[T any](v any) T {
	var t T
	t, _ = v.(T)
	return t
}

// convertNamed assigns a comma-ok read into a named result of type T.
func convertNamed[T any](v any) (t T) {
	t, _ = v.(T)
	return
}

// convertMapAssign assigns a comma-ok map read into an existing variable of type T.
func convertMapAssign[T any](m map[string]T, key string) T {
	var t T
	t, _ = m[key]
	return t
}

// useGlobal gives the package variable a value that it does not change.
func useGlobal() int {
	c := &global
	c.red++
	return c.red
}

func main() {
	fromInterface()
	fromMap()
	forClauses()
	unchanged()
}

// fromInterface changes the values that comma-ok type assertions yield, which
// does not change the value in the interface.
func fromInterface() {
	// A new variable, in an if statement and on its own.
	var v opaque = color{1, 10}
	if c, ok := v.(color); ok {
		c.alpha = 99
		println("changed:", c.alpha)
	}
	println("if:", v.opacity())
	c, ok := v.(color)
	c.alpha = 98
	println("define:", v.opacity(), ok)
	var d, ok2 = v.(color)
	d.alpha = 97
	println("var:", v.opacity(), ok2)

	// A variable, a field and a package variable that exist already.
	c, ok = v.(color)
	c.alpha = 96
	println("assign:", v.opacity(), ok)
	var b box
	b.c, ok = v.(color)
	b.c.alpha = 95
	println("field:", v.opacity(), ok)
	global, ok = v.(color)
	global.alpha = 94
	println("global:", v.opacity(), useGlobal(), ok)

	// A variable that a pointer or a closure changes.
	e, ok := v.(color)
	p := &e
	p.alpha = 93
	println("pointer:", v.opacity(), ok)
	f, ok := v.(color)
	func() { f.alpha = 92 }()
	println("closure:", v.opacity(), f.alpha, ok)
	func() {
		c, _ := v.(color)
		c.alpha = 89
		d, _ := v.(color)
		println("in closure:", v.opacity(), c.alpha, d.alpha)
	}()

	// The results of functions that return what they read.
	g := unbox(v)
	g.alpha = 91
	println("returned:", v.opacity())
	h := convert[color](v)
	h.alpha = 90
	println("generic:", v.opacity())
	ha := convertAssign[color](v)
	ha.alpha = 88
	hn := convertNamed[color](v)
	hn.alpha = 87
	println("generic assign:", v.opacity())
	var gv any = genericBox[color]{v: color{1, 10}}
	var gb genericBox[color]
	gb, _ = gv.(genericBox[color])
	gb.v.alpha = 86
	println("generic struct:", gv.(genericBox[color]).v.alpha)

	// An array.
	var a any = [2]int{1, 2}
	if arr, ok := a.([2]int); ok {
		arr[0] = 99
		println("changed:", arr[0])
	}
	println("array:", a.([2]int)[0])
}

// fromMap changes the values that comma-ok map reads yield, which does not
// change the map.
func fromMap() {
	// A new variable, in an if statement and on its own.
	m := map[string]color{"a": {1, 10}}
	if c, ok := m["a"]; ok {
		c.alpha = 99
		println("changed:", c.alpha)
	}
	println("map if:", m["a"].alpha)
	c, ok := m["a"]
	c.alpha = 98
	println("map define:", m["a"].alpha, ok)
	var d, ok2 = m["a"]
	d.alpha = 97
	println("map var:", m["a"].alpha, ok2)

	// A variable, a field and a package variable that exist already.
	c, ok = m["a"]
	c.alpha = 96
	println("map assign:", m["a"].alpha, ok)
	var b box
	b.c, ok = m["a"]
	b.c.alpha = 95
	println("map field:", m["a"].alpha, ok)
	global, ok = m["a"]
	global.alpha = 94
	println("map global:", m["a"].alpha, ok)

	// The result of a function that returns what it reads.
	g, ok := lookup(m, "a")
	g.alpha = 93
	println("map returned:", m["a"].alpha, ok)
	gm := convertMapAssign(m, "a")
	gm.alpha = 92
	println("map generic assign:", m["a"].alpha)

	// A missing key, and an array.
	x, ok := m["b"]
	x.alpha = 92
	println("missing:", m["b"].alpha, len(m), ok)
	arrays := map[int][2]int{1: {1, 2}}
	if arr, ok := arrays[1]; ok {
		arr[0] = 99
		println("changed:", arr[0])
	}
	println("map array:", arrays[1][0])
}

// forClauses reads values in the clauses of for statements.
func forClauses() {
	m := map[int]color{0: {1, 10}, 1: {2, 20}}
	i := 0
	for c, ok := m[i]; ok; c, ok = m[i] {
		c.alpha++
		println("clause:", c.alpha)
		i++
	}
	var c color
	var ok bool
	i = 0
	for c, ok = m[i]; ok; c, ok = m[i] {
		c.alpha++
		i++
	}
	println("clauses:", m[0].alpha, m[1].alpha, c.alpha)
}

// unchanged keeps a value that it does not change while the map and the
// interface get other ones.
func unchanged() {
	m := map[string]color{"a": {1, 10}}
	c, _ := m["a"]
	m["a"] = color{2, 20}
	println("replaced:", c.alpha, m["a"].alpha)
	var v opaque = c
	d, _ := v.(color)
	v = color{3, 30}
	println("replaced:", d.alpha, v.opacity())

	// A copy of the unchanged variable is a value of its own.
	e := d
	e.alpha = 99
	list := []color{d}
	list[0].alpha = 98
	println("copied:", d.alpha, e.alpha, list[0].alpha)
}
