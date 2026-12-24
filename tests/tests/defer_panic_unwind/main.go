package main

import (
	"fmt"
	"runtime"
	"sync"

	"github.com/s4wave/goscript/tests/tests/defer_panic_unwind/subpkg"
)

type c1 struct{ name string }

func (c c1) Close()   { fmt.Println("close", c.name); panic("close " + c.name) }
func (c c1) Recover() { fmt.Println("m", c.name, recover()) }

func cleanup(s string) { fmt.Println("cleanup", s) }

func multi() {
	defer cleanup("1")
	defer cleanup("2")
	defer c1{"x"}.Close()
	defer cleanup("3")
}

func multiPanic() {
	defer cleanup("1")
	defer c1{"y"}.Close()
	defer cleanup("3")
	panic("body")
}

func crossPkg() {
	defer subpkg.Handle()
	panic("cross")
}

func awaited() (s string) {
	var mu sync.Mutex
	c := make(chan int)
	go func() { c <- 1 }()
	defer func() {
		<-c
		mu.Lock()
		defer mu.Unlock()
		if r := recover(); r != nil {
			s = fmt.Sprint("awaited ", r)
		}
	}()
	panic("aw")
}

func helperInDefer() {
	defer func() { fmt.Println("outer", recover()) }()
	defer func() {
		func() {
			defer func() { fmt.Println("inner", recover()) }()
		}()
	}()
	panic("P")
}

func main() {
	run := func(name string, f func()) {
		defer func() { fmt.Println(name, "->", recover()) }()
		f()
	}
	run("multi", multi)
	run("multiPanic", multiPanic)
	run("cross", crossPkg)
	run("awaited", func() { fmt.Println(awaited()) })
	run("helper", helperInDefer)
	run("method", func() { defer c1{"z"}.Recover(); panic("mm") })
	run("methodvalue", func() { f := c1{"z"}.Recover; defer f(); panic("mv") })
	run("goexit", func() {
		done := make(chan int)
		go func() {
			defer close(done)
			defer func() { recover() }()
			defer func() { panic("during exit") }()
			runtime.Goexit()
		}()
		<-done
	})
	run("loop", func() {
		for i := range 3 {
			func() {
				defer func() {
					if r := recover(); r != nil {
						fmt.Println("i", i, r)
					}
				}()
				if i == 1 {
					panic(i)
				}
				fmt.Println("ok", i)
			}()
		}
	})
}
