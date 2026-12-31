package main

var (
	a = 10
	b = a + 5
	c = b * 2
)

type settings struct{ n int }

var initial = load()
var derived = initial.double()
var cached = derived.n
var table = map[string]int{"n": 7}
var forward = delayed
var seen = forward
var delayed = 4

func load() settings { return settings{table["n"]} }

func (s settings) double() settings { return settings{2 * s.n} }

func main() {
	println("a:", a)
	println("b:", b)
	println("c:", c)
	println("derived:", cached, derived.n, initial.n)
	println("forward:", seen, forward, delayed)
}
