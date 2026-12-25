package main

func run(frames <-chan int, done <-chan string) string {
	command := true
	out := ""
	for {
		if command {
			select {
			case result := <-done:
				out += result
				command = false
				continue
			default:
			}
		}
		select {
		case frame := <-frames:
			switch frame {
			case 1:
				if command {
					out += "busy "
					continue
				}
				out += "input "
			case 2:
				out += "resize "
				continue
			case 3:
				return out + "close"
			}
		case result := <-done:
			out += result
			command = false
		}
	}
}

// first returns from every case, unless one leaves the select first.
func first(ch <-chan int, skip bool) int {
	select {
	case v, ok := <-ch:
		if skip || !ok {
			break
		}
		return v
	}
	return -1
}

// drain leaves the loop, or the select in it, by label.
func drain(ch <-chan int) (sum int) {
loop:
	for {
	wait:
		select {
		case v := <-ch:
			for range 3 {
				if v == 2 {
					break wait
				}
				if v == 3 {
					break loop
				}
				sum += v
			}
			continue loop
		}
		sum += 100
	}
	return sum
}

// retry jumps back in a case, whose break then leaves the select.
func retry(ch <-chan int) int {
	tries := 0
	select {
	case v := <-ch:
	again:
		tries++
		if tries < v {
			goto again
		}
		if tries == v {
			break
		}
		return 0
	}
	return tries
}

// serve never returns.
func serve(started chan<- bool) int {
	started <- true
	select {}
}

func main() {
	frames := make(chan int, 3)
	done := make(chan string, 1)
	frames <- 2
	frames <- 1
	frames <- 3
	done <- "done "
	println(run(frames, done))

	nums := make(chan int, 4)
	nums <- 7
	nums <- 8
	println(first(nums, false), first(nums, true))
	nums <- 1
	nums <- 2
	nums <- 3
	println(drain(nums))
	nums <- 4
	println(retry(nums))
	started := make(chan bool)
	go serve(started)
	println(<-started)
}
