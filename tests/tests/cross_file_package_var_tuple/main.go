package main

const defaultName = "default"

var calls int

func count() (int, int) {
	calls++
	return calls, calls * 10
}

// jobs is filled before pick.go receives from it.
var jobs = filledJobs()

func filledJobs() chan int {
	filled := make(chan int, 1)
	filled <- 7
	close(filled)
	return filled
}

func main() {
	println(name, known, size)
	println("calls", calls, second, third)
	println("job", job, open)

	// Another file assigns the results, also through a pointer.
	name, size = "changed", 3
	job = 8
	p := &third
	*p = 30
	println("assigned", name, size, job, third)

	// A receive declares its two results in a function too.
	var value, ok = <-jobs
	println("closed", value, ok)
}
