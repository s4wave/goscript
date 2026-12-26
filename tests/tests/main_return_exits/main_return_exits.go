package main

import "time"

// main returns while a ticker and a timer are running and two goroutines are
// waiting. The program ends at once, so nothing prints after main.
func main() {
	// A ticker that nobody stops, and a goroutine that receives from it.
	ticker := time.NewTicker(time.Hour)
	go func() {
		for range ticker.C {
			println("tick")
		}
	}()

	// A timer that would print after main has returned.
	time.AfterFunc(2*time.Second, func() {
		println("timer fired after main")
	})

	// A goroutine that waits forever.
	started := make(chan bool)
	go func() {
		started <- true
		<-make(chan bool)
	}()
	<-started

	defer println("deferred")
	println("main returns")
}
