package main

// Pins the text of the floats and complex numbers that print and println
// write, which has the fewest digits that hold the value, and an exponent
// below 1e-4 and from 1e+06.
type celsius float64

type ratio float32

type wave complex128

type number interface {
	int | int64 | float32 | float64 | complex64 | complex128
}

type box[T number] struct {
	value T
}

func (b *box[T]) show() {
	println("box", b.value)
}

func show[T number](v T) {
	println("generic", v)
}

func showAny[T any](v T) {
	println("any", v)
}

func integers[T int | uint8](v T) {
	println("integers", v)
}

func pair() (int, float64) {
	return 1000000, 1000000
}

func triple() (float32, string, complex64) {
	return 0.1, "s", 0.1i
}

func zero() float64 {
	return 0
}

func main() {
	// Special values.
	z := zero()
	inf := 1 / z
	println("zero", z, "negative", -z, "inf", inf, -inf, "nan", inf-inf)
	println("float32", float32(z), float32(-z), float32(inf), float32(-inf), float32(inf-inf))

	// The exponent starts at 1e+06 and below 1e-4.
	for _, f := range []float64{
		1, -1, 1.5, 0.1, 100, 99999, 100000, 123456, 999999, 999999.5, 1000000,
		1234567, 12345678.9, 1e20, 1e21, 1e22, 0.001, 0.0001, 0.00012345,
		0.00001, 1e-7, 1.0 / 3, 2.0 / 3, 3.141592653589793, 1e100, 1e-100,
		1.7976931348623157e308, 2.2250738585072014e-308, 5e-324,
		float64(int64(1) << 40), 9007199254740993,
	} {
		println(f, -f, float32(f), complex(f, -f), complex64(complex(-f, f)))
	}

	// Values that round in a float32.
	println(float32(0.1), float32(16777217), float32(3.4028235e38), float32(1e-45), float32(1)/3)
	println(float32(1373783.25), float32(1373783.75), float32(63200.5625), float32(217280.125))
	var f32 float32 = 0.1
	println(f32, float64(f32), f32*3, f32+0.2)

	// Complex numbers with special parts.
	c := complex(1, 2)
	println(c, -c, c*c, complex64(c))
	println(complex(inf, -inf), complex(-z, -z), complex(inf-inf, inf-inf), complex(z, inf))

	// Constants, expressions and conversions.
	println(1.0, 2.5, 1e3, 1e6, 1e-9, 3+4i, 2i, float32(1)/4, 7/2.0)
	println(float64(7), float64(1<<40), real(c), imag(c)*1e10)
	const big = 1 << 62
	println(float64(big), float32(big))

	// Named types.
	println(celsius(36.6), celsius(4e9), ratio(0.7), wave(c))

	// Values in structs, slices, maps and pointers.
	s := struct{ f float64 }{1e9}
	p := &s.f
	println([]float64{1e8}[0], map[string]float32{"k": 0.3}["k"], s.f, *p)

	// Integers beside floats keep their text.
	println(1000000, 1e6, int64(1)<<40, uint64(1)<<63, "text", true, 'a')

	// A type argument chooses the text of a type parameter.
	show(1000000)
	show(int64(1000000))
	show(1e6)
	show(float32(0.1))
	show(complex64(1e7))
	show(c)
	showAny(1e7)
	showAny(10000000)
	showAny("text")
	showAny(celsius(1e7))
	integers(1000000)
	(&box[float64]{1e6}).show()
	(&box[int]{1000000}).show()

	// The results of a call.
	println(pair())
	println(triple())

	// The print builtin, deferred calls and calls in goroutines.
	print(1.5, 1e6, 2i, " ", 1, "\n")
	done := make(chan bool)
	go func() {
		defer close(done)
		defer println("deferred", 1e6, f32, c)
	}()
	<-done
	x := 1e6
	defer println("argument at defer", x)
	x = 2
	println("last", x)
}
