package main

// The call needs a constant of the other file, so every variable of the tuple
// initializes lazily.
var name, known, size = pick("")

// Each call runs once and in order, even when no one reads its results.
var _, second = count()
var unread, _ = count()
var third, _ = count()

// The receive suspends the package initializer.
var job, open = <-jobs

func pick(value string) (string, bool, int) {
	if value == "" {
		value = defaultName
	}
	return value, true, len(value)
}
