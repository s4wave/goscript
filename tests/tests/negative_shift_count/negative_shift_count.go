package main

// Pins shifts by negative counts, which Go panics on for every integer type,
// whether the count is a variable, an expression or a call, and in compound
// assignments, whose count keeps its own type: a count of 256 or -1 is not
// converted to the uint8 it shifts.
var calls int

func count(n int) int {
	calls++
	return n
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

type flags struct {
	bits uint8
}

func signedCounts(n int) {
	var i8 int8 = 1
	var i16 int16 = 1
	var i32 int32 = -64
	var i64 int64 = 1
	var i int = 1
	try("int8 <<", func() { println(i8 << n) })
	try("int8 >>", func() { println(i8 >> n) })
	try("int16 <<", func() { println(i16 << n) })
	try("int16 >>", func() { println(i16 >> n) })
	try("int32 <<", func() { println(i32 << n) })
	try("int32 >>", func() { println(i32 >> n) })
	try("int64 <<", func() { println(i64 << n) })
	try("int64 >>", func() { println(i64 >> n) })
	try("int <<", func() { println(i << n) })
	try("int >>", func() { println(i >> n) })
}

func unsignedValues(n int) {
	var u8 uint8 = 200
	var u16 uint16 = 1
	var u32 uint32 = 1
	var u64 uint64 = 1
	var u uint = 1
	var p uintptr = 1
	try("uint8 <<", func() { println(u8 << n) })
	try("uint8 >>", func() { println(u8 >> n) })
	try("uint16 <<", func() { println(u16 << n) })
	try("uint16 >>", func() { println(u16 >> n) })
	try("uint32 <<", func() { println(u32 << n) })
	try("uint32 >>", func() { println(u32 >> n) })
	try("uint64 <<", func() { println(u64 << n) })
	try("uint64 >>", func() { println(u64 >> n) })
	try("uint <<", func() { println(u << n) })
	try("uint >>", func() { println(u >> n) })
	try("uintptr <<", func() { println(p << n) })
	try("uintptr >>", func() { println(p >> n) })
	try("one", func() { println(int64(1)<<n, uint64(1)<<n) })
}

func countTypes(a int8, b int16, c int32, d int64) {
	var x int32 = 3
	try("int8 count", func() { println(x << a) })
	try("int16 count", func() { println(x >> b) })
	try("int32 count", func() { println(x << c) })
	try("int64 count", func() { println(x >> d) })
	try("count expression", func() { println(x << (a - 1)) })
	try("count remainder", func() { println(x<<(c%8), x>>(c%8)) })
	try("count mask", func() { println(x<<(c&7), x>>(c&7)) })
}

func assigns(n int) {
	var u8 uint8 = 1
	var i16 int16 = -2
	var u32 uint32 = 1
	var i64 int64 = 1
	var u64 uint64 = 1
	var u uint = 1
	try("uint8 <<=", func() { u8 <<= n; println(u8) })
	try("uint8 >>=", func() { u8 >>= n; println(u8) })
	try("int16 <<=", func() { i16 <<= n; println(i16) })
	try("int16 >>=", func() { i16 >>= n; println(i16) })
	try("uint32 <<=", func() { u32 <<= n; println(u32) })
	try("uint32 >>=", func() { u32 >>= n; println(u32) })
	try("int64 <<=", func() { i64 <<= n; println(i64) })
	try("int64 >>=", func() { i64 >>= n; println(i64) })
	try("uint64 <<=", func() { u64 <<= n; println(u64) })
	try("uint64 >>=", func() { u64 >>= n; println(u64) })
	try("uint <<=", func() { u <<= n; println(u) })

	// Elements, map entries, fields and pointers shift the same way.
	values := []uint8{1}
	entries := map[string]uint8{"k": 1}
	f := &flags{bits: 1}
	target := &values[0]
	try("element <<=", func() { values[0] <<= n; println(values[0]) })
	try("map <<=", func() { entries["k"] <<= n; println(entries["k"]) })
	try("field <<=", func() { f.bits <<= n; println(f.bits) })
	try("pointer <<=", func() { *target <<= n; println(*target) })
	try("call <<=", func() { u8 <<= count(n); println(u8) })
}

func main() {
	for _, n := range []int{-1, 0, 2, 40, 256, 257} {
		println("count", n)
		signedCounts(n)
		unsignedValues(n)
		assigns(n)
	}
	countTypes(-1, -2, -3, -4)
	countTypes(1, 2, 3, 4)

	// A count with side effects is evaluated once.
	var x int16 = 5
	calls = 0
	try("call count", func() { println(x << count(-1)) })
	try("call count", func() { println(x << count(3)) })
	println("calls", calls)
}
