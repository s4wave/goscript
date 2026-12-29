package main

import (
	"math"
	"time"
)

// sizer returns its size as two values, as the Matrix of gonum does.
type sizer interface {
	Dims() (rows, cols int)
}

// grid counts the calls of its Dims method.
type grid struct {
	rows, cols int
	calls      int
}

func (g *grid) Dims() (rows, cols int) {
	g.calls++
	return g.rows, g.cols
}

func triple() (int, int, int) { return 4, 9, 2 }

func wide() (int64, int64) { return math.MaxInt64, math.MaxInt64 - 1 }

func names() (string, string, string) { return "moon", "aardvark", "zebra" }

func floats(x, y float64) (float64, float64) { return x, y }

func pair(s string) (string, string) { return s, "z" }

func wordLen(s string) int { return len(s) }

// syncMinMax stays synchronous even when its arguments contain the word await.
func syncMinMax() (string, string, int) {
	return min("await ", "z"), min(pair("await ")), min(wordLen("await "), 9, 2)
}

// slowWord blocks before it returns a string.
func slowWord() string {
	time.Sleep(time.Millisecond)
	return "alpha"
}

// slow blocks before it returns its values.
func slow() (int, int) {
	time.Sleep(time.Millisecond)
	return 7, 3
}

func main() {
	// The results of the call are the values that are compared.
	g := &grid{rows: 5, cols: 3}
	var s sizer = g
	n := min(s.Dims())
	println("method:", n, max(s.Dims()))
	println("calls:", g.calls)

	// Calls can return more values, and values of other types.
	println("three:", min(triple()), max(triple()))
	println("int64:", min(wide()), max(wide()))
	println("strings:", min(names()), max(names()))
	println("nan:", math.IsNaN(min(floats(1, math.NaN()))), math.IsNaN(max(floats(math.NaN(), 1))))
	println("zero:", math.Signbit(min(floats(0, math.Copysign(0, -1)))))

	// The result is a value for the expression around the call.
	println("sum:", min(triple())+max((triple())), make([]int, min(s.Dims()))[0])
	println("slow:", min(slow()), max(slow()), min(slowWord(), "z"))
	a, b, c := syncMinMax()
	println("sync:", a, b, c)
}
