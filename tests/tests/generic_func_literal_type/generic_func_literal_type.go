package main

import "reflect"

// box is a generic type with a method that returns a function value.
type box[T any] struct {
	v T
}

func (b *box[T]) getter() any {
	return func() T { return b.v }
}

func (b *box[T]) get() T { return b.v }

// mapper is a generic function type.
type mapper[T any] func(T) T

// constant returns a function value whose type depends on T.
func constant[T any](v T) any {
	return func() T { return v }
}

// nested returns a function value made by another function literal.
func nested[T any](v T) any {
	outer := func() any {
		return func(T) []T { return []T{v} }
	}
	return outer()
}

// lookup returns a function value whose type is made of two parameters.
func lookup[K comparable, V any](m map[K]V) any {
	return func(k K) (V, bool) {
		v, ok := m[k]
		return v, ok
	}
}

// variadic returns a variadic function value.
func variadic[T any](n int) any {
	return func(vs ...T) int { return len(vs) + n }
}

// bound returns a method value of a generic type.
func bound[T any](v T) any {
	b := &box[T]{v}
	return b.get
}

// expr returns a method expression of a generic type.
func expr[T any]() any {
	return (*box[T]).get
}

// identity is used as a function value with the type argument of its caller.
func identity[T any](v T) T { return v }

// instance returns a function value of a generic function.
func instance[T any]() any {
	return identity[T]
}

// apply is used as a function value with explicit type arguments.
func apply[T, U any](v T, f func(T) U) U { return f(v) }

// swapped returns an instance whose type arguments have the names of the
// type parameters of apply in another order.
func swapped[U, T any]() any {
	return apply[U, T]
}

// named returns a function value of a generic function type.
func named[T any]() any {
	return mapper[T](func(v T) T { return v })
}

// isGetter reports whether v is a function that returns a T.
func isGetter[T any](v any) bool {
	_, ok := v.(func() T)
	return ok
}

func main() {
	// The type of a value has the type argument in place of T.
	s := constant("a")
	f, ok := s.(func() string)
	_, isInt := s.(func() int)
	_, isAny := s.(func() any)
	println(f(), ok, isInt, isAny)
	println(isGetter[string](s), isGetter[int](s), isGetter[int](constant(1)))
	println(reflect.TypeOf(constant(1)).String(), reflect.TypeOf(constant([]string{})).String())
	println(reflect.TypeOf(constant(1)) == reflect.TypeOf(constant(2)), reflect.TypeOf(constant(1)) == reflect.TypeOf(constant("a")))

	// Types that are made of type parameters, also within another literal.
	g, ok := nested(2.5).(func(float64) []float64)
	println(ok, len(g(1)))
	l, ok := lookup(map[string]int{"a": 1}).(func(string) (int, bool))
	n, found := l("a")
	println(ok, n, found)
	v, ok := variadic[bool](1).(func(...bool) int)
	_, isSlice := variadic[bool](1).(func([]bool) int)
	println(ok, v(true, false), isSlice)

	// Literals in methods, method values and method expressions.
	_, ok = (&box[int]{1}).getter().(func() int)
	_, isString := (&box[int]{1}).getter().(func() string)
	println(ok, isString)
	b, ok := bound("b").(func() string)
	println(ok, b())
	_, ok = expr[int]().(func(*box[int]) int)
	println(ok)

	// Instances of generic functions and function types.
	id, ok := instance[int]().(func(int) int)
	println(ok, id(3))
	_, ok = any(apply[int, string]).(func(int, func(int) string) string)
	println(ok, reflect.TypeOf(apply[int, string]).String())
	println(reflect.TypeOf(swapped[int, string]()).String())
	m, ok := named[int]().(mapper[int])
	_, isOther := named[int]().(mapper[string])
	println(ok, m(4), isOther)

	// A struct type argument, and a type switch.
	switch constant(box[int]{5}).(type) {
	case func() int:
		println("int")
	case func() box[string]:
		println("box[string]")
	case func() box[int]:
		println("box[int]")
	default:
		println("other")
	}
}
