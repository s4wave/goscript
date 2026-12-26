package main

import (
	"math"
	"unique"
)

type index int

type route struct {
	key any
	via *zone
}

type zone struct {
	name string
}

func main() {
	a := unique.Make(zone{name: "eth0"})
	b := unique.Make(zone{name: "eth0"})
	c := unique.Make(zone{name: "eth1"})

	println(a == b)
	println(a == c)
	println(a.Value().name)

	// Pointers are equal only to themselves, whatever they point to.
	p, q := &zone{name: "p"}, &zone{name: "p"}
	handle := unique.Make(p)
	p.name = "changed"
	println(handle == unique.Make(p), unique.Make(p) == unique.Make(q))

	// Interfaces are equal with the same type and value.
	println(unique.Make[any](1) == unique.Make[any](1), unique.Make[any](1) == unique.Make[any](int64(1)))
	println(unique.Make[any](index(1)) == unique.Make[any](index(1)), unique.Make[any](index(1)) == unique.Make[any](1))
	println(unique.Make[any](zone{"a"}) == unique.Make[any](zone{"a"}), unique.Make[any](p) == unique.Make[any](*p))
	println(unique.Make(route{1, p}) == unique.Make(route{1, p}), unique.Make(route{1, p}) == unique.Make(route{1, q}))
	println(unique.Make("a") == unique.Make("a"), unique.Make([2]int{1, 2}) == unique.Make([2]int{1, 2}))

	// A NaN equals nothing.
	println(unique.Make(math.NaN()) == unique.Make(math.NaN()), unique.Make(0.0) == unique.Make(math.Copysign(0, -1)))
}
