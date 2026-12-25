package main

import (
	"fmt"
	"reflect"
)

// field returns the first field of v, or the panic it recovers.
func field(v reflect.Value) (s string) {
	defer func() {
		if r := recover(); r != nil {
			_, isErr := r.(*reflect.ValueError)
			s = fmt.Sprint("recovered: ", isErr, " ", r)
		}
	}()
	return v.Field(0).String()
}

func main() {
	type T struct{ S string }
	println(field(reflect.ValueOf(T{S: "ok"})))
	println(field(reflect.Value{}))

	// what may be set, and what a field that is not exported allows
	type inner struct{ E int }
	type U struct {
		X int8
		y string
		inner
	}
	u := U{y: "q"}
	v := reflect.ValueOf(&u).Elem()
	x, y, e := v.Field(0), v.Field(1), v.Field(2).Field(0)
	fmt.Println(x.CanSet(), y.CanSet(), y.CanInterface(), y.CanAddr(), e.CanSet(), y)
	fmt.Println(reflect.ValueOf(u).Field(0).CanSet(), reflect.ValueOf([]int{1}).Index(0).CanSet())
	x.SetInt(300)
	e.SetInt(5)
	fmt.Println(u.X, u.E)
	for _, f := range []func(){
		func() { reflect.ValueOf(1).SetInt(2) },
		func() { reflect.ValueOf(u).Field(0).Set(reflect.ValueOf(int8(1))) },
		func() { x.SetString("a") },
		func() { x.Set(y) },
		func() { y.SetString("x") },
		func() { y.Interface() },
		func() { v.Field(9) },
		func() { reflect.Value{}.Type() },
		func() { reflect.Value{}.Interface() },
		func() { reflect.ValueOf("a").Int() },
		func() { reflect.ValueOf(1).Len() },
	} {
		func() {
			defer func() { fmt.Println(recover()) }()
			f()
		}()
	}
}
