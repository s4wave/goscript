package main

// Pins that a shift evaluates its value exactly once, and before the count,
// for every count: a count of 32 or more shifts all bits out of an integer
// of 32 bits or fewer, but the calls in the value still run and the panics
// of the value still happen.
var calls int

type holder struct {
	bits  uint32
	array [2]uint8
}

func next[T int8 | int16 | int32 | int64 | int | uint8 | uint16 | uint32 | uint64 | uint](v T) T {
	calls++
	return v
}

func count(name string, n uint) uint {
	println("count", name, "after", calls, "calls")
	return n
}

func (h *holder) get() uint32 {
	calls++
	return h.bits
}

type getter interface {
	get() uint32
}

// try prints the panic of f, or that it returned.
func try(name string, f func()) {
	defer func() {
		if e := recover(); e != nil {
			println(name, "panics:", e.(error).Error())
		}
	}()
	f()
	println(name, "returns")
}

func variableCounts(n uint, i int) {
	calls = 0
	println("int8", next(int8(1))<<n, next(int8(-1))>>n, calls)
	println("int16", next(int16(1))<<n, next(int16(-1))>>n, calls)
	println("int32", next(int32(1))<<n, next(int32(-1))>>n, calls)
	println("uint8", next(uint8(1))<<n, next(uint8(200))>>n, calls)
	println("uint16", next(uint16(1))<<n, next(uint16(200))>>n, calls)
	println("uint32", next(uint32(1))<<n, next(uint32(200))>>n, calls)
	println("int", next(1)<<(n%32), next(-9)>>n, calls)
	println("int64", next(int64(1))<<n, next(int64(-9))>>n, calls)
	println("uint64", next(uint64(1))<<n, next(uint64(9))>>n, calls)
	println("signed count", next(int16(3))<<i, next(uint32(3))<<i, calls)
	println("expression", (next(uint32(3))+1)<<n, uint8(next(uint32(259)))<<n, -next(int32(5))<<n, calls)
	println("nested", next(uint32(1))<<n<<n, (next(uint32(1))<<n|1)<<(n+1), calls)
}

func constantCounts() {
	calls = 0
	println("int8", next(int8(1))<<32, next(int8(-1))>>32, calls)
	println("uint32", next(uint32(1))<<40, next(uint32(1))>>40, calls)
	println("int64", next(int64(1))<<64, next(int64(-1))>>64, calls)
	println("small", next(int32(1))<<4, next(uint8(255))<<4, calls)
	println("wide", next(uint16(1))<<20, next(uint8(1))<<31, calls)
}

func operands(n uint) {
	calls = 0
	h := &holder{bits: 5}
	var g getter = h
	println("method", h.get()<<n, g.get()<<n, calls)
	fn := func() uint16 { calls++; return 7 }
	println("function value", fn()<<n, func() int8 { calls++; return 1 }()<<n, calls)
	ch := make(chan uint32, 2)
	ch <- 1
	ch <- 2
	println("receive", <-ch<<n, len(ch))
	println("field", h.bits<<n, h.array[1]<<n, uint32(len(h.array))<<n)
	println("order", next(uint32(1))<<count("variable", n), next(uint32(1))<<count("again", 3))
	var u8 uint8 = 1
	u8 <<= next(n)
	bits := []uint16{1, 2}
	bits[next(1)] <<= n
	println("assign", u8, bits[0], bits[1], calls)
}

func panics(n uint) {
	values := []uint32{1}
	idx := 1
	var h *holder
	var p *int16
	var v any = "text"
	zero := uint32(0)
	negative := -1
	try("index", func() { println(values[idx] << n) })
	try("field", func() { println(h.bits << n) })
	try("dereference", func() { println(*p << n) })
	try("division", func() { println((8 / zero) << n) })
	try("shift", func() { println((zero << negative) << n) })
	try("assertion", func() {
		defer func() {
			println("recovered", recover() != nil)
		}()
		println(v.(int32) << n)
	})
	try("constant count", func() { println(values[idx] << 32) })
}

func main() {
	for _, n := range []uint{0, 3, 31, 32, 33, 64} {
		println("shift by", n)
		variableCounts(n, int(n))
		operands(n)
	}
	constantCounts()
	panics(2)
	panics(32)
	panics(100)
}
