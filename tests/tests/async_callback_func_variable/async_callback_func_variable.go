package main

import (
	"context"
	"sync"
	"time"
)

type step func(ch chan int) int

type stepper struct {
	run step
}

func receive(ch chan int) int {
	return <-ch
}

func receiveTwo(ch chan int) int {
	a := <-ch
	b := <-ch
	return a*10 + b
}

func choose(two bool) step {
	if two {
		return receiveTwo
	}
	return receive
}

func signal(ch chan int) {
	println("signaled:", <-ch)
}

// Each goroutine or callback below makes its only waiting call through a
// function variable or field.
func main() {
	ch := make(chan int)
	done := make(chan int, 1)

	// A go statement calls the literal itself.
	go func() {
		run := choose(true)
		got := run(ch)
		done <- got
	}()
	ch <- 1
	ch <- 2
	println("go:", <-done)

	// WaitGroup.Go starts the literal, which calls a variable or a field.
	var wg sync.WaitGroup
	sums := make([]int, 2)
	s := stepper{run: choose(false)}
	wg.Go(func() {
		run := receive
		if len(sums) == 2 {
			run = receiveTwo
		}
		got := run(ch)
		sums[0] = got
	})
	ch <- 3
	ch <- 4
	wg.Wait()
	wg.Go(func() {
		got := s.run(ch)
		sums[1] = got
	})
	ch <- 5
	wg.Wait()
	println("wait group:", sums[0], sums[1])

	// Wait also waits for a call without results.
	wg.Go(func() {
		wait := signal
		wait(ch)
	})
	ch <- 6
	wg.Wait()
	println("signal done")

	// A timer and a context run their functions as goroutines.
	time.AfterFunc(time.Millisecond, func() {
		run := choose(false)
		got := run(ch)
		done <- got
	})
	ch <- 7
	println("timer:", <-done)

	ctx, cancel := context.WithCancel(context.Background())
	context.AfterFunc(ctx, func() {
		run := choose(true)
		got := run(ch)
		done <- got
	})
	cancel()
	ch <- 8
	ch <- 9
	println("context:", <-done)
}
