package main

func identity[T any](value T) T {
	return value
}

// In all three contexts the destination signature supplies the type argument.
func choose[T any]() func(T) T { return identity }

func apply(f func(int) int) int { return f(17) }

var fixed func(int) int = identity

func main() {
	println(fixed(11), choose[string]()("chosen"), apply(identity))
	fn := identity[int]
	println(fn(7))
}
