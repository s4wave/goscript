package main

import "math"

func main() {
	maxVal := ""
	minVal := "~"
	for _, c := range "3215A" {
		maxVal = max(string(c), maxVal)
		minVal = min(string(c), minVal)
	}
	println("loop:", maxVal, minVal)

	println("two-arg:", min("beta", "alpha"), max("alpha", "beta"))
	println("multi-arg:", min("delta", "alpha", "charlie", "bravo"), max("alpha", "delta", "charlie", "bravo"))
	println("middle-wins:", min("moon", "aardvark", "zebra"), max("ant", "zoo", "yak"))

	nan := math.NaN()
	println("nan:", math.IsNaN(min(nan, 1)), math.IsNaN(max(1, nan)))

	negZero := math.Copysign(0, -1)
	posZero := 0.0
	println("zero:", math.Signbit(min(posZero, negZero)), math.Signbit(max(negZero, posZero)))

	// The operands of a constant call have types of their own.
	const wide = min(int64(3), 2)
	println("constant:", wide, min(int64(3), 2), max(uint64(3), 9), any(min(int64(3), 2)) == any(int64(2)), any(max(1, float32(0.1))) == any(float32(1)))

	mixed(3, 5, 0.1)
}

// limit is untyped, so it takes the type of the values it is compared with.
const (
	limit = 4
	ratio = 0.2
)

// mixed calls min and max with variables and untyped constants, which take the
// type of the result. A constant that is chosen must equal, as an interface
// and as a map key, a value of that type.
func mixed(x int64, u uint64, f float32) {
	println("mixed:", min(x, 2), max(limit, x), min(u, 1<<63, limit), max(u, 1<<63), min(x, 2.0), max(-1, x, 'a'))
	println("mixed equal:", any(max(x, limit)) == any(int64(4)), any(min(u, limit)) == any(uint64(4)), any(max(f, ratio)) == any(float32(0.2)))
	names := map[int64]string{3: "three", 4: "four"}
	println("mixed keys:", names[min(x, limit)], names[max(x, limit)])
	println("mixed sum:", max(x, limit)+x, min(u, limit)*u)
}
