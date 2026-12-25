package main

// done stands for the deferred calls of these functions, whose stacks may
// recover because release is a function value that the compiler cannot see into.
func done(name string) func() {
	return func() { println("deferred", name) }
}

// voidReturn returns early from a function without results.
func voidReturn(early bool) {
	release := done("void")
	defer release()
	if early {
		println("void early")
		return
	}
	println("void end")
}

// valueReturn returns the value that n had before the deferred call ran.
func valueReturn(early bool) int {
	n := 1
	release := func() {
		n += 10
		println("deferred value", n)
	}
	defer release()
	if early {
		return n
	}
	n++
	return n
}

// tupleReturn returns several unnamed results.
func tupleReturn(early bool) (int, string) {
	n := 1
	release := func() {
		n += 10
		println("deferred tuple", n)
	}
	defer release()
	if early {
		return n, "early"
	}
	return n + 1, "end"
}

// laterDefer returns before the only deferred call that may recover.
func laterDefer(early bool) int {
	defer println("deferred plain")
	if early {
		return 1
	}
	defer func() { println("recovered", recover() != nil) }()
	panic("later")
}

// loopReturn returns from a loop above the defer statement of the loop.
func loopReturn() int {
	for i := 0; ; i++ {
		if i == 2 {
			return i
		}
		release := done("loop")
		defer release()
	}
}

// namedLoopReturn is loopReturn with a result that the deferred calls set.
func namedLoopReturn() (n int) {
	for i := 0; ; i++ {
		if i == 2 {
			return i
		}
		release := func() { n += 10 }
		defer release()
	}
}

// gotoReturn returns above a defer statement that a goto jumps back over.
func gotoReturn() (n int) {
	i := 0
again:
	if i == 2 {
		return i
	}
	release := func() { n += 10 }
	defer release()
	i++
	goto again
}

// each is an iterator over 0 and 1.
func each(yield func(int) bool) {
	for i := range 2 {
		if !yield(i) {
			return
		}
	}
}

// rangeReturn returns from the body of a range over a function.
func rangeReturn() int {
	release := done("range")
	defer release()
	for i := range each {
		if i == 1 {
			return i
		}
	}
	return -1
}

// rangeNamedReturn sets its result in the deferred call after such a return.
func rangeNamedReturn(bare bool) (n int, s string) {
	release := func() {
		n += 10
		s += " deferred"
	}
	defer release()
	for i := range each {
		for j := range each {
			if i == 1 && bare {
				n, s = 5, "bare"
				return
			}
			if i == 1 && j == 1 {
				return i, "range"
			}
		}
	}
	return -1, ""
}

// panicOnReturn returns its value though a deferred call panics, since
// another one recovers.
func panicOnReturn() int {
	defer func() { println("recovered", recover().(string)) }()
	defer func() { panic("in deferred call") }()
	return 7
}

// asyncReturn waits in its deferred calls, which run before it returns.
func asyncReturn(early bool, ch chan int) int {
	release := func() { println("deferred receive", <-ch) }
	defer release()
	if early {
		ch <- 1
		return 1
	}
	ch <- 2
	return 2
}

// asyncLoopReturn returns the result of a call that waits before the
// deferred calls of a loop run.
func asyncLoopReturn(ch chan int) int {
	for i := 0; ; i++ {
		if i == 1 {
			return receive(ch)
		}
		release := done("async loop")
		defer release()
		ch <- 3
	}
}

func receive(ch chan int) int {
	n := <-ch
	println("received", n)
	return n
}

// asyncLaterDefer returns above the only deferred call that waits.
func asyncLaterDefer(early bool, ch chan int) (n int) {
	first := func() { n++ }
	defer first()
	second := func() { n *= 10 }
	defer second()
	if early {
		return 2
	}
	defer func() { n += <-ch }()
	ch <- 4
	return 3
}

func main() {
	for _, early := range []bool{true, false} {
		voidReturn(early)
		println(valueReturn(early))
		println(tupleReturn(early))
		println(laterDefer(early))
		println(rangeNamedReturn(early))
	}
	println(loopReturn())
	println(namedLoopReturn())
	println(gotoReturn())
	println(rangeReturn())
	println(panicOnReturn())

	ch := make(chan int, 1)
	println(asyncReturn(true, ch))
	println(asyncReturn(false, ch))
	println(asyncLoopReturn(ch))
	println(asyncLaterDefer(true, ch))
	println(asyncLaterDefer(false, ch))

	// A function literal returns as a declared function does.
	func() {
		release := done("literal")
		defer release()
		if len(ch) == 0 {
			return
		}
		println("not reached")
	}()
}
