package main

import "reflect"

// op is a named function type.
type op func(int) int

// counter has methods used as values.
type counter struct {
	n int
}

func (c *counter) add(n int) int {
	c.n += n
	return c.n
}

// double is a package variable that is initialized with a function literal.
var double = func(n int) int { return 2 * n }

// adders returns function values with the same signature.
func adders() []any {
	var fns []any
	for i := range 3 {
		fns = append(fns, func(n int) int { return n + i })
	}
	return fns
}

// local returns a function value whose type refers to a type of the function.
func local(n int) any {
	type pair struct {
		a, b int
	}
	return func() pair { return pair{n, n + 1} }
}

// describe tells which function type v has.
func describe(v any) string {
	switch v.(type) {
	case op:
		return "op"
	case func(int) int:
		return "func(int) int"
	case func(...int) int:
		return "func(...int) int"
	}
	return "other"
}

func main() {
	// Values with the same signature share its type, and are called apart.
	for _, fn := range adders() {
		println(describe(fn), reflect.TypeOf(fn).String(), fn.(func(int) int)(10))
	}
	println(describe(double), double(4))

	// A named type with that signature is another type.
	inc := func(n int) int { return n + 1 }
	println(describe(inc), describe(op(inc)), reflect.TypeOf(op(inc)).String(), describe(inc))
	println(reflect.TypeOf(inc) == reflect.TypeOf(double), reflect.TypeOf(inc) == reflect.TypeOf(op(inc)))

	// A variadic one is another type, too.
	println(describe(func(ns ...int) int { return len(ns) }))

	// Method values and expressions.
	c := &counter{}
	println(describe(c.add), c.add(2), describe((*counter).add))

	// A value whose type refers to a local type.
	println(describe(local(1)), reflect.TypeOf(local(1)).Out(0).NumField())
}
