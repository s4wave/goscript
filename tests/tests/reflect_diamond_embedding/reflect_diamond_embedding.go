// Reflection finds the promoted methods of a struct that embeds the same type
// along more than one path.
package main

import (
	"fmt"
	"reflect"
)

type Root struct{}

func (Root) M() string { return "root" }

type Base struct{ Root }
type Mid struct{ Base }
type Deep struct{ Mid }

// T has M through Base at a shallower level than through Deep, both by way of
// the same Base.
type T struct {
	Deep
	Base
}

type TG[X any] struct {
	Deep
	Base
}

type TR[X any] struct {
	Base
	Deep
}

type UG[X any] struct{ V }

type V struct{}

func (V) M() string { return "v" }

type U struct{ V }

type U3 struct{ U }

func main() {
	show := func(v any) {
		ty := reflect.TypeOf(v)
		for i := range ty.NumMethod() {
			fmt.Print(ty.Method(i).Name, " ", reflect.ValueOf(v).Method(i).Call(nil)[0], " ")
		}
		fmt.Println(ty.NumMethod())
	}
	show(struct {
		TG[int]
		UG[int]
	}{})
	show(struct {
		TG[int]
		U
	}{})
	show(struct {
		UG[int]
		TR[int]
	}{})
	show(struct {
		TR[string]
		U3
	}{})
	show(struct {
		TG[int]
		Base
	}{})
	show(struct {
		TG[int]
		V
	}{})
	show(TG[int]{})
}
