// Command main sums squares that goroutines send over a channel.
package main

import (
	"fmt"
	"sync"
)

func main() {
	// card:start
	squares := make(chan int)
	var wg sync.WaitGroup
	for i := 1; i <= 3; i++ {
		wg.Go(func() { squares <- i * i })
	}
	go func() {
		wg.Wait()
		close(squares)
	}()

	total := 0
	for n := range squares {
		total += n
	}
	fmt.Println("sum of squares:", total)
	// card:end
}
