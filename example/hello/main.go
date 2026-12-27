// Command main receives a greeting that a goroutine sends over a channel.
package main

import "fmt"

// card:start
func main() {
	ch := make(chan string)
	go func() {
		ch <- "Hello, TypeScript"
	}()
	fmt.Println(<-ch)
}
// card:end
