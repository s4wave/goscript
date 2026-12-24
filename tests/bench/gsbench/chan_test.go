package gsbench

import "testing"

// BenchmarkChanBuffered fills and drains a buffered channel without blocking.
func BenchmarkChanBuffered(b *testing.B) {
	ch := make(chan int, 128)
	for range b.N {
		for i := range cap(ch) {
			ch <- i
		}
		for range cap(ch) {
			sinkI += <-ch
		}
	}
}

// BenchmarkChanPingPong hands a value to another goroutine and back over
// unbuffered channels, so each side blocks once per round.
func BenchmarkChanPingPong(b *testing.B) {
	ping, pong := make(chan int), make(chan int)
	go func() {
		for v := range ping {
			pong <- v + 1
		}
		close(pong)
	}()
	for i := range b.N {
		ping <- i
		sinkI = <-pong
	}
	close(ping)
}

// BenchmarkChanSelect waits on a work channel and a done channel, as a
// worker loop does.
func BenchmarkChanSelect(b *testing.B) {
	work, done := make(chan int), make(chan struct{})
	go func() {
		for i := range b.N {
			work <- i
		}
		close(done)
	}()
	for {
		select {
		case v := <-work:
			sinkI += v
		case <-done:
			return
		}
	}
}
