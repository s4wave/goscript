// Contexts of the program take part in cancellation, and AfterFunc runs once, as
// in Go.
package main

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"time"
)

// own is a context of the program that can be canceled.
type own struct {
	context.Context
	done chan struct{}
	mu   sync.Mutex
	err  error
}

func (o *own) Done() <-chan struct{} { return o.done }

func (o *own) Err() error {
	o.mu.Lock()
	defer o.mu.Unlock()
	return o.err
}

func (o *own) cancel() {
	o.mu.Lock()
	o.err = errors.New("own end")
	o.mu.Unlock()
	close(o.done)
}

// calls is a context that runs functions itself when it ends.
type calls struct {
	own
	fs map[int]func()
	n  int
}

func (c *calls) AfterFunc(f func()) func() bool {
	c.n++
	n := c.n
	c.fs[n] = f
	return func() bool {
		_, ok := c.fs[n]
		delete(c.fs, n)
		return ok
	}
}

type key struct{}

func testOwn() {
	o := &own{Context: context.WithValue(context.Background(), key{}, "v"), done: make(chan struct{})}
	child, cancel := context.WithCancelCause(o)
	grand, stop := context.WithTimeout(child, time.Hour)
	defer stop()
	defer cancel(nil)
	fmt.Println(child.Err(), grand.Value(key{}))
	o.cancel()
	<-grand.Done()
	fmt.Println(child.Err(), grand.Err(), context.Cause(child))
	late, end := context.WithCancel(o)
	defer end()
	<-late.Done()
	fmt.Println(late.Err())
}

func testCalls() {
	c := &calls{own: own{Context: context.Background(), done: make(chan struct{})}, fs: map[int]func(){}}
	a, cancelA := context.WithCancel(c)
	b, cancelB := context.WithCancel(c)
	defer cancelB()
	fmt.Println(len(c.fs))
	cancelA()
	fmt.Println(len(c.fs), a.Err(), b.Err())
	c.cancel()
	for _, f := range c.fs {
		f()
	}
	<-b.Done()
	fmt.Println(b.Err())
}

func testAfterFunc() {
	ctx, cancel := context.WithCancel(context.Background())
	ran := make(chan int, 4)
	stop1 := context.AfterFunc(ctx, func() { ran <- 1 })
	stop2 := context.AfterFunc(ctx, func() { ran <- 2 })
	fmt.Println(stop1(), stop1())
	cancel()
	fmt.Println(<-ran, stop2(), len(ran))
	context.AfterFunc(ctx, func() { ran <- 3 })
	fmt.Println(<-ran)
	free := context.WithoutCancel(ctx)
	fmt.Println(free.Err(), free.Done() == nil, ctx.Err())
	fmt.Println(ctx, free, context.WithValue(ctx, key{}, 1))
}

func main() {
	testOwn()
	testCalls()
	testAfterFunc()
}
