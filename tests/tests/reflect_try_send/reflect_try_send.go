// Value.TrySend checks the value before it looks for room in the channel.
package main

import (
	"fmt"
	"reflect"
)

func try(name string, f func()) {
	defer func() { fmt.Println(name, "recover", recover()) }()
	f()
}

type S struct{ x int }

func testSend() {
	var nilc chan int
	full := make(chan int, 1)
	full <- 1
	unb := make(chan int)
	ro := (<-chan int)(full)
	closed := make(chan int, 1)
	close(closed)
	for _, c := range []struct {
		n string
		c any
	}{{"nil", nilc}, {"full", full}, {"unb", unb}, {"ro", ro}, {"closed", closed}, {"int", 3}} {
		for _, x := range []struct {
			n string
			v reflect.Value
		}{{"ok", reflect.ValueOf(3)}, {"str", reflect.ValueOf("a")}, {"zero", reflect.Value{}}, {"ro", reflect.ValueOf(S{1}).Field(0)}} {
			try(c.n+" "+x.n, func() { fmt.Println(reflect.ValueOf(c.c).TrySend(x.v)) })
		}
	}
}

type P struct{}

func (*P) M() string { return "P.M" }

type Num int

func (Num) M() string { return "Num.M" }

func main() {
	testSend()
}
