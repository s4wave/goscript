package main

import "github.com/s4wave/goscript/tests/tests/imported_generic_function/helper"

func collectValues(value helper.Value) ([]helper.Value, error) {
	return helper.Collect(value)
}

func collectAssigned(value helper.Value) ([]helper.Value, error) {
	values, err := helper.Collect(value)
	if err != nil {
		return nil, err
	}
	return values, nil
}

func wrapper[T any]() func(T) helper.Box[T] { return helper.Wrap }

func pack[T any](v T) any { return v }

// The dictionary for *Box[T] must carry the concrete type argument when
// pack converts it to an interface.
func roundTrip[T any](value T) bool {
	b := helper.Wrap(value)
	p, ok := pack(&b).(*helper.Box[T])
	return ok && p == &b
}

func main() {
	println("inferred:", wrapper[int]()(12).Value, roundTrip[int64](17))
	box := helper.Wrap(21)
	println("wrapped:", box.Value)
	values, err := collectValues(helper.IntValue{N: 34})
	if err != nil {
		println(err.Error())
		return
	}
	println("collected:", values[0].GetValue())
	assigned, err := collectAssigned(helper.IntValue{N: 35})
	if err != nil {
		println(err.Error())
		return
	}
	println("assigned:", assigned[0].GetValue())
}
