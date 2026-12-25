package main

import (
	"fmt"
	"math"
)

func main() {
	// The special functions are accurate to nearly every digit.
	functions := []struct {
		name string
		f    func(float64) float64
	}{
		{"Erf", math.Erf},
		{"Erfc", math.Erfc},
		{"Erfinv", math.Erfinv},
		{"Gamma", math.Gamma},
		{"J0", math.J0},
		{"J1", math.J1},
		{"Y0", math.Y0},
		{"Y1", math.Y1},
		{"Jn", func(x float64) float64 { return math.Jn(3, x) }},
		{"Yn", func(x float64) float64 { return math.Yn(2, x) }},
		{"Lgamma", func(x float64) float64 { y, sign := math.Lgamma(x); return y * float64(sign) }},
	}
	for _, fn := range functions {
		for _, x := range []float64{0.1, 0.5, 0.9, 1.5, 3.7, 20.3, 143.7} {
			fmt.Printf("%s(%v) = %.12g\n", fn.name, x, fn.f(x))
		}
	}

	// Halves round away from zero, and a zero keeps the sign.
	fmt.Println(math.Round(-0.5), math.Round(-2.5), math.Round(2.5), math.Round(-0.2), math.Round(0.49999999999999994))
	fmt.Println(math.Remainder(-8, 2), math.Remainder(5, 3), math.Remainder(5, 2), math.Remainder(1e300, 3))
	fmt.Println(math.Modf(-3))
	fmt.Println(math.Modf(-3.25))

	// The ends of the range of a float64.
	fmt.Println(math.Frexp(math.MaxFloat64))
	fmt.Println(math.Frexp(math.SmallestNonzeroFloat64))
	fmt.Println(math.Ldexp(1, -1074), math.Ldexp(0.75, -1073), math.Ldexp(math.SmallestNonzeroFloat64, 2000), math.Ldexp(1, 1024))
	fmt.Println(math.Logb(math.MaxFloat64), math.Ilogb(5e-324), math.Logb(math.NaN()))

	// Infinities and NaN.
	inf, nan := math.Inf(1), math.NaN()
	fmt.Println(math.Max(inf, nan), math.Min(nan, -inf), math.Max(1, nan), math.Pow(-1, inf), math.Pow(-1, nan))

	// A fused multiply and add rounds once.
	x := 1 + math.Pow(2, -30)
	fmt.Println(math.FMA(x, x, -x*x), math.FMA(0.1, 10, -1), math.FMA(1e300, 1e300, math.Inf(-1)))

	// A constant expression is exact, and only its value rounds.
	fmt.Println(0.1+0.2, 0.1*3, float32(0.1)+float32(0.2), 1/3.0*3)
}
