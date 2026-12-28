package main

// Generic code whose type parameter holds an integer type applies each
// operator with the representation, width, wraparound and traps of its type
// argument: int64 and uint64 stay bigint, the narrower integers wrap at their
// width, and a division by zero or a negative shift count panics as Go does.

type I64 interface{ ~int64 }
type U64 interface{ ~uint64 }
type Integer interface {
	~int | ~int8 | ~int16 | ~int32 | ~int64 | ~uint | ~uint8 | ~uint16 | ~uint32 | ~uint64 | ~uintptr
}
type Mixed interface{ ~int64 | ~uint64 }
type Ord interface{ ~int64 | ~float64 | ~string }
type Str interface{ ~string }

type Millis int64

type Box[T I64] struct {
	Val T
	Tag string
}

func (b *Box[T]) Add(d T) T {
	b.Val += d
	return b.Val
}

func add[T I64](v, d T) T        { return v + d }
func sub[T I64](v, d T) T        { return v - d }
func mul[T I64](v, d T) T        { return v * d }
func quo[T I64](v, d T) T        { return v / d }
func rem[T I64](v, d T) T        { return v % d }
func band[T I64](v, d T) T       { return v & d }
func bor[T I64](v, d T) T        { return v | d }
func bxor[T I64](v, d T) T       { return v ^ d }
func bandnot[T I64](v, d T) T    { return v &^ d }
func shl[T I64](v T, n uint) T   { return v << n }
func shr[T I64](v T, n uint) T   { return v >> n }
func shlN[T I64](v T, n int) T   { return v << n }
func shrN[T I64](v T, n int) T   { return v >> n }
func neg[T I64](v T) T           { return -v }
func compl[T I64](v T) T         { return ^v }
func plus[T I64](v T) T          { return +v }
func less[T I64](a, b T) bool    { return a < b }
func lessEq[T I64](a, b T) bool  { return a <= b }
func greater[T I64](a, b T) bool { return a > b }
func eq[T I64](a, b T) bool      { return a == b }
func neq[T I64](a, b T) bool     { return a != b }

func lit[T I64](v T) T       { return v + 4 }
func litSub[T I64](v T) T    { return 100 - v }
func litMul[T I64](v T) T    { return v * 3 }
func litQuo[T I64](v T) T    { return v / -2 }
func litRem[T I64](v T) T    { return v % -2 }
func litShift[T I64](v T) T  { return v << 4 }
func litCmp[T I64](v T) bool { return v < 1<<40 }
func litEq[T I64](v T) bool  { return v == 0 }

func uadd[T U64](v, d T) T      { return v + d }
func usub[T U64](v, d T) T      { return v - d }
func umul[T U64](v, d T) T      { return v * d }
func uquo[T U64](v, d T) T      { return v / d }
func urem[T U64](v, d T) T      { return v % d }
func uand[T U64](v, d T) T      { return v & d }
func uor[T U64](v, d T) T       { return v | d }
func uxor[T U64](v, d T) T      { return v ^ d }
func uandnot[T U64](v, d T) T   { return v &^ d }
func ushl[T U64](v T, n uint) T { return v << n }
func ushr[T U64](v T, n uint) T { return v >> n }
func uneg[T U64](v T) T         { return -v }
func ucompl[T U64](v T) T       { return ^v }
func uless[T U64](a, b T) bool  { return a < b }
func ulit[T U64](v T) T         { return v + 4 }
func ulitCmp[T U64](v T) bool   { return v > 1<<40 }
func ueq[T U64](a, b T) bool    { return a == b }

func iadd[T Integer](v, d T) T      { return v + d }
func imul[T Integer](v, d T) T      { return v * d }
func iquo[T Integer](v, d T) T      { return v / d }
func irem[T Integer](v, d T) T      { return v % d }
func ishl[T Integer](v T, n uint) T { return v << n }
func ishr[T Integer](v T, n uint) T { return v >> n }
func ishlN[T Integer](v T, n int) T { return v << n }
func ishrN[T Integer](v T, n int) T { return v >> n }
func ushrN[T U64](v T, n int) T     { return v >> n }
func ineg[T Integer](v T) T         { return -v }
func icompl[T Integer](v T) T       { return ^v }
func ixor[T Integer](v, d T) T      { return v ^ d }
func iless[T Integer](a, b T) bool  { return a < b }
func ilit[T Integer](v T) T         { return v + 4 }

func u2add[T Integer](v, d T) T      { return v + d }
func u2sub[T Integer](v, d T) T      { return v - d }
func u2xor[T Integer](v, d T) T      { return v ^ d }
func u2shr[T Integer](v T, n uint) T { return v >> n }
func u2shl[T Integer](v T, n uint) T { return v << n }
func u2compl[T Integer](v T) T       { return ^v }
func u2lit[T Integer](v T) T         { return v + 4 }

func mixAdd[T Mixed](v, d T) T    { return v + d }
func mixSub[T Mixed](v, d T) T    { return v - d }
func mixCmp[T Mixed](a, b T) bool { return a < b }
func ordAdd[T Ord](v, d T) T      { return v + d }
func ordCmp[T Ord](a, b T) bool   { return a < b }
func ordEq[T Ord](a, b T) bool    { return a == b }
func strAdd[T Str](a, b T) T      { return a + b }
func strCmp[T Str](a, b T) bool   { return a < b }

func stepUp[T Integer](v T) T {
	v++
	v += 2
	v *= 3
	v -= 1
	v /= 2
	v %= 100
	v &= v & v
	v |= 1
	v ^= 0x10
	v &^= 2
	v <<= 1
	v >>= 1
	return v
}

func stepDown[T Integer](v T) T {
	v--
	return v
}

func widen[T Integer](v T) int64     { return int64(v) }
func narrow[T Integer](v T) int32    { return int32(v) }
func toByte[T Integer](v T) uint8    { return uint8(v) }
func toFloat[T Integer](v T) float64 { return float64(v) }
func toRune[T Integer](v T) string   { return string(rune(v)) }
func fromT[T I64](v T) int           { return int(v) }
func toUint8[T I64](v T) uint8       { return uint8(v) }

func zero[T Integer]() T {
	var z T
	return z
}

func total[T Integer](xs []T) T {
	var sum T
	for _, x := range xs {
		sum += x
	}
	return sum
}

func twice[T I64](b *Box[T]) T { return b.Val + b.Val }

func switchV[T I64](v T) string {
	switch v {
	case 0:
		return "zero"
	case 1 << 40:
		return "forty"
	}
	return "other"
}

// boxed holds a value of the type parameter in a struct, to step its field.
type boxed[T Integer] struct {
	At T
}

// everyTarget steps and compounds a value of the type parameter through each
// kind of assignable storage, so that no target loses its write.
func everyTarget[T ~int64](seed T) {
	m := map[string]T{"a": seed, "b": seed}
	m["a"] += 3
	m["a"]++
	m["b"]--
	m["c"] = seed
	m["c"]++
	println("target map:", m["a"], m["b"], m["c"], len(m))
	println("target map missing:", m["zzz"], m["zzz"]+1)

	// A map inside a struct and a slice, and a map of maps.
	outer := struct{ Inner map[string]T }{Inner: map[string]T{"k": seed}}
	outer.Inner["k"]++
	println("target struct map:", outer.Inner["k"])
	list := []map[string]T{{"k": seed}}
	list[0]["k"]--
	println("target slice map:", list[0]["k"])
	nested := map[string]map[string]T{"o": {"i": seed}}
	nested["o"]["i"] += 2
	println("target nested map:", nested["o"]["i"])

	// A slice element, a struct field, a pointer dereference and a variable.
	xs := []T{seed, seed}
	xs[1] += 5
	xs[1]++
	println("target slice:", xs[0], xs[1])
	bx := &boxed[T]{At: seed}
	bx.At++
	bx.At += 4
	println("target field:", bx.At)
	ptr := &bx.At
	*ptr++
	println("target deref:", bx.At)
	v := seed
	(v)++
	v--
	println("target paren:", v)

	// The map and key expressions of a map element step are read once.
	calls := 0
	pick := func() map[string]T {
		calls++
		return m
	}
	m["a"]++
	pick()["a"]++
	println("target once:", calls, m["a"])
}

// typedConstants stores constants of the type parameter's type, including the
// ends of the int64 and uint64 ranges, in each kind of place a constant enters.
func typedConstants[T I64]() T {
	var mx T = 9223372036854775807
	var mn T = -9223372036854775808
	println("constant declared:", mx, mn, mx+1, mn-1, -mn)
	m := map[string]T{"max": mx}
	println("constant map:", m["max"])
	xs := []T{mx, mn}
	println("constant slice:", xs[0], xs[1])
	bx := boxed[T]{At: mx}
	println("constant field:", bx.At)
	println("constant typed:", T(9223372036854775807), T(-9223372036854775808))
	println("constant compare:", mx == 9223372036854775807, mx < 9223372036854775807, T(9223372036854775807) == mx)
	println("constant add:", mx+9223372036854775806, mn+9223372036854775807)
	return mint[T]()
}

func mint[T I64]() T {
	var v T = 9223372036854775807
	return v
}

// typedIntConstants stores the ends of Go's 64-bit int range in a value of
// the type parameter.
func typedIntConstants[T ~int | ~int64]() T {
	var mx T = 9223372036854775807
	var mn T = -9223372036854775808
	println("iconstant declared:", mx, mn, mx+1, mn-1)
	return mx
}

// typedUintConstants stores the ends of Go's 64-bit unsigned range in a value
// of the type parameter.
func typedUintConstants[T U64]() T {
	var mx T = 18446744073709551615
	// A constant of the type parameter's type beyond any int enters as a
	// variable of the type; Go accepts it where the type set holds its value.
	var top T = 18446744073709551615
	println("uconstant declared:", mx, mx+1, top)
	println("uconstant compare:", mx == top, mx > 0, top+1 == 0)
	println("uconstant add:", mx+18446744073709551615, mx+18446744073709551614)
	return top
}

// everyTargetU steps a value of the unsigned type parameter through each kind
// of assignable storage, wrapping at 64 bits.
func everyTargetU[T U64](seed T) {
	m := map[string]T{"a": seed}
	m["a"]--
	m["a"] -= 8
	println("utarget map:", m["a"], m["missing"])
	xs := []T{seed}
	xs[0] -= 8
	xs[0]--
	println("utarget slice:", xs[0])
	bx := &boxed[T]{At: seed}
	bx.At--
	println("utarget field:", bx.At)
}

// everyNarrow steps a value of a narrow signed type parameter through each
// kind of assignable storage, wrapping at its width.
func everyNarrow[T ~int8 | ~int32](seed T) {
	m := map[string]T{"a": seed}
	m["a"] += 3
	m["a"]++
	m["b"]--
	println("ntarget map:", m["a"], m["b"], m["missing"])
	xs := []T{seed}
	xs[0] *= 3
	xs[0]--
	println("ntarget slice:", xs[0])
	bx := &boxed[T]{At: seed}
	bx.At++
	println("ntarget field:", bx.At)
	v := seed
	(v)--
	println("ntarget paren:", v)
}

// smallConstants stores a constant of the type parameter's type within the
// safe integers of JavaScript, which a number-represented type argument keeps
// as its number and a bigint-represented one as its bigint.
func smallConstants[T ~int | ~int64 | ~uint8]() T {
	var v T = 100
	xs := []T{100}
	return v + xs[0] + 1
}

// makeLen, makeCap, makeChanCap, makeMapLen, makeBytes, makeBytesCap, makeFloats,
// indexSlice, setSlice, indexWindow, setWindow, indexBytes, indexString and
// sliceBounds consume a value of the type parameter as the JavaScript number
// that a length, a capacity, an index or a bound is, which a bigint type
// argument converts at run time.
func makeLen[T Integer](n T) int {
	return len(make([]int, n))
}

func makeCap[T Integer](n T, c T) int {
	s := make([]int, n, c)
	return len(s) + cap(s)
}

func makeChanCap[T Integer](n T) int {
	return cap(make(chan int, n))
}

func makeMapLen[T Integer](n T) int {
	m := make(map[int]int, n)
	m[1] = 2
	return len(m)
}

func makeBytes[T Integer](n T) int {
	return len(make([]byte, n))
}

func makeBytesCap[T Integer](n T) int {
	return cap(make([]byte, 0, n))
}

func makeFloats[T Integer](n T) int {
	return len(make([]float64, n))
}

func indexSlice[T Integer](n T) int {
	s := []int{4, 5, 6, 7}
	return s[n]
}

func setSlice[T Integer](n T) int {
	s := []int{1, 2, 3, 4}
	s[n] = 99
	return s[n]
}

func indexWindow[T Integer](n T) int {
	s := []int{1, 2, 3, 4, 5}
	w := s[1:]
	return w[n]
}

func setWindow[T Integer](n T) int {
	s := []int{1, 2, 3, 4, 5}
	w := s[1:4]
	w[n] = 99
	return s[1+n]
}

func indexBytes[T Integer](n T) byte {
	b := []byte("abcd")
	return b[n]
}

func indexString[T Integer](n T) byte {
	s := "abcd"
	return s[n]
}

func sliceBounds[T Integer](lo T, hi T) int {
	s := []int{1, 2, 3, 4, 5}
	t := s[lo:hi]
	return len(t) + cap(t)
}

func sliceThree[T Integer](lo T, hi T, mx T) int {
	s := []int{1, 2, 3, 4, 5}
	t := s[lo:hi:mx]
	return len(t) + cap(t)
}

func catch(fn func()) (msg string) {
	msg = "no panic"
	func() {
		defer func() {
			if r := recover(); r != nil {
				if err, ok := r.(error); ok {
					msg = err.Error()
				} else {
					msg = "non-error panic"
				}
			}
		}()
		fn()
	}()
	return msg
}

func main() {
	maxi := int64(9223372036854775807)
	mini := int64(-9223372036854775808)
	println("int64 add wrap", add(maxi, 1))
	println("int64 sub wrap", sub(mini, 1))
	println("int64 mul wrap", mul(int64(1)<<62, 4))
	println("int64 div", quo(int64(-9), 2), quo(mini, -1))
	println("int64 rem", rem(int64(-9), 2), rem(mini, -1))
	println("int64 bits", band(int64(-1), 0x1234), bor(int64(1)<<40, 1), bxor(int64(5), -1), bandnot(int64(0xff), 0x0f))
	println("int64 shifts", shl(int64(1), 40), shl(int64(1), 63), shl(int64(1), 64), shr(mini, 63), shr(int64(-16), 2))
	println("int64 unary", neg(int64(1)), neg(mini), compl(int64(5)), plus(int64(7)))
	println("int64 compare", less(mini, int64(0)), lessEq(maxi, maxi), greater(int64(1), int64(2)), eq(maxi, maxi), neq(maxi, maxi))

	println("int64 literals", lit(int64(1)<<40), litSub(int64(1)<<40), litMul(int64(1)<<62), litQuo(maxi), litRem(int64(-9)), litShift(int64(1)))
	println("int64 literal compare", litCmp(int64(1)<<40), litCmp(int64(1)<<41), litEq(zero[int64]()), litEq(int64(1)))

	println("uint64 add wrap", uadd(^uint64(0), uint64(1)))
	println("uint64 sub wrap", usub(uint64(0), uint64(1)))
	println("uint64 mul wrap", umul(uint64(1)<<63, 2))
	println("uint64 div", uquo(^uint64(0), 3), urem(^uint64(0), 3))
	println("uint64 bits", uand(uint64(1)<<63|0xff, 0x0f), uor(uint64(1)<<63, 1), uxor(^uint64(0), 0x0f), uandnot(uint64(0xff), 0x0f))
	println("uint64 shifts", ushl(uint64(1), 63), ushl(uint64(1), 64), ushr(uint64(1)<<63, 63), ushr(^uint64(0), 1))
	println("uint64 unary", uneg(uint64(1)), uneg(uint64(0)), ucompl(uint64(0)))
	println("uint64 compare", uless(uint64(1), uint64(1)<<63), ulit(uint64(1)<<63), ulitCmp(uint64(1)<<41), ueq(uint64(1)<<63, uint64(1)<<63))

	println("int narrow", iadd(int8(120), int8(120)), iadd(int16(32767), 1), iadd(int32(2147483647), 1), iadd(^int(0), 1))
	println("int narrow mul", imul(int8(100), 2), imul(int32(1<<20), 1<<12))
	println("int narrow div", iquo(int8(-128), int8(-1)), irem(int8(-128), int8(-1)), iquo(int32(-9), 2))
	println("int narrow shifts", ishl(int8(1), 7), ishl(int8(1), 8), ishr(int8(-16), 1), ishl(int(1), 40), ishr(int(-16), 2))
	println("int narrow unary", ineg(int8(-128)), ineg(int32(-2147483648)), icompl(int8(5)), ixor(int16(0xff), -1))
	println("int narrow compare", iless(int8(-1), 1), ilit(int8(127)))
	println("uint narrow", u2add(uint8(250), 10), u2sub(uint16(1), 2), u2xor(uint32(255), 15))
	println("uint narrow shifts", u2shr(uint8(250), 1), u2shl(uint8(200), 1), u2shr(uint(1)<<63, 63), u2compl(uint8(5)))
	println("uint narrow literal", u2lit(uint(1)<<40))

	println("mixed", mixAdd(int64(1)<<62, int64(1)<<62), mixSub(uint64(0), 1), mixCmp(uint64(1)<<63, 1), mixCmp(int64(-1), 1))
	println("ordered", ordAdd(int64(1), 2), ordCmp("a", "b"), ordEq(1.5, 1.5), ordEq(int64(1), int64(1)))
	println("strings", strAdd("a", "b"), strCmp("a", "b"))

	println("named", add(Millis(1000), 500))

	println("steps", stepUp(int64(1)<<62), stepUp(int8(100)), stepUp(uint8(250)), stepUp(int(1)<<40), stepUp(uint(1)<<40))
	println("steps down", stepDown(int64(mini)), stepDown(uint8(0)), stepDown(int32(-2147483648)))

	println("convert", widen(int8(-5)), widen(uint64(1)<<63), narrow(int64(1)<<40), toByte(int64(300)), toByte(int16(-1)))
	println("convert float", toFloat(int64(1)<<40) == 1099511627776.0, toFloat(int64(-5)) == -5.0, toFloat(uint64(1)<<63) == 9223372036854775808.0)
	println("convert rune", toRune(int64(65)))
	println("convert from T", fromT(int64(1)<<40), toUint8(int64(300)))

	println("slice element", total([]int64{1, 2, 3}), total([]int8{120, 120}), total([]uint64{uint64(1) << 63, uint64(1) << 63}))
	b := &Box[int64]{Val: 1 << 40, Tag: "x"}
	println("struct field", b.Add(1), twice(b), b.Tag)

	println("zero", zero[int64](), zero[int8](), zero[uint64]())
	println("switch", switchV(int64(0)), switchV(int64(1)<<40), switchV(int64(2)))

	var z8 int8
	var zi int64
	var zu uint64
	var n = -1
	println("targets int64")
	everyTarget(int64(-7))
	println("targets uint64")
	everyTargetU(uint64(7))
	println("targets narrow")
	everyNarrow(int8(-7))
	everyNarrow(int32(-7))
	println("constants int64")
	println(typedConstants[int64]())
	println("constants uint64")
	println(typedUintConstants[uint64]())
	println("constants int64")
	println(typedIntConstants[int64]())
	println("constants small")
	println(smallConstants[int](), smallConstants[int64](), smallConstants[uint8]())
	println("constants narrow")
	c8 := int8(127)
	cmin := int8(-128)
	println(c8+1, cmin-1)
	println("divide by zero", catch(func() { println(quo(int64(1), zi)) }))
	println("divide by zero narrow", catch(func() { println(iquo(int8(1), z8)) }))
	println("divide by zero uint", catch(func() { println(uquo(uint64(1), zu)) }))
	println("remainder by zero", catch(func() { println(rem(int64(1), zi)) }))
	println("negative shift", catch(func() { println(ishl(int(1), uint(0))) }))
	println("negative shift right", catch(func() { println(ishr(int(-16), uint(0))) }))
	println("negative count", catch(func() { println(ishl(int(1), uint(n))) }))
	println("negative signed narrow", catch(func() { println(ishlN(int8(1), n)) }))
	println("negative signed narrow right", catch(func() { println(ishrN(int8(-16), n)) }))
	println("negative signed int", catch(func() { println(ishlN(int(1), n)) }))
	println("negative signed uint64", catch(func() { println(ushrN(uint64(1), n)) }))

	// A value of the type parameter that a length, capacity, index or bound
	// consumes as a number converts for a bigint type argument.
	println("make len", makeLen(int(4)), makeLen(int8(3)), makeLen(int64(4)), makeLen(uint64(4)))
	println("make cap", makeCap(int(2), int(5)), makeCap(int64(2), int64(5)), makeCap(uint64(2), uint64(5)))
	println("make chan cap", makeChanCap(int(3)), makeChanCap(int64(3)), makeChanCap(uint64(3)))
	println("make map len", makeMapLen(int(1)), makeMapLen(int64(8)), makeMapLen(uint64(8)))
	println("make bytes", makeBytes(int(3)), makeBytes(int64(3)))
	println("make bytes cap", makeBytesCap(int(5)), makeBytesCap(int64(5)))
	println("make floats", makeFloats(int(4)), makeFloats(int64(4)))
	println("index slice", indexSlice(int(2)), indexSlice(int64(2)), indexSlice(uint64(2)))
	println("set slice", setSlice(int(2)), setSlice(int64(2)), setSlice(uint64(2)))
	println("index window", indexWindow(int(2)), indexWindow(int64(2)), indexWindow(uint64(2)))
	println("set window", setWindow(int(1)), setWindow(int64(1)), setWindow(uint64(1)))
	println("index bytes", indexBytes(int(1)), indexBytes(int64(1)), indexBytes(uint64(1)))
	println("index string", indexString(int(1)), indexString(int64(1)), indexString(uint64(1)))
	println("slice bounds", sliceBounds(int(1), int(3)), sliceBounds(int64(1), int64(3)), sliceBounds(uint64(1), uint64(3)))
	println("slice three", sliceThree(int(1), int(2), int(3)), sliceThree(int64(1), int64(2), int64(3)), sliceThree(uint64(1), uint64(2), uint64(3)))
	_ = n
}
