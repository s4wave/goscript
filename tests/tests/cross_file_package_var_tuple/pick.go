package main

// The call needs a constant of the other file, so every variable of the tuple
// initializes on first read.
var name, known, size = pick("")

func pick(value string) (string, bool, int) {
	if value == "" {
		value = defaultName
	}
	return value, true, len(value)
}
