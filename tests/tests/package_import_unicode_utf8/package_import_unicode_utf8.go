package main

import "unicode/utf8"

func checkBytes(label string, b []byte) {
	println(label, "RuneCount:", utf8.RuneCount(b))
	println(label, "Valid:", utf8.Valid(b))
	r, size := utf8.DecodeLastRune(b)
	println(label, "Last rune:", r, "size:", size)
}

func main() {
	// Test basic UTF-8 functions
	s := "Hello, 世界"

	// Test RuneCountInString
	count := utf8.RuneCountInString(s)
	println("Rune count:", count)

	// Test DecodeRuneInString
	r, size := utf8.DecodeRuneInString(s)
	println("First rune:", r, "size:", size)

	// Test ValidString
	valid := utf8.ValidString(s)
	println("Valid UTF-8:", valid)

	// Test with bytes
	b := []byte(s)

	// Test RuneCount
	byteCount := utf8.RuneCount(b)
	println("Byte rune count:", byteCount)

	// Test DecodeRune
	br, bsize := utf8.DecodeRune(b)
	println("First rune from bytes:", br, "size:", bsize)

	// Test Valid
	bvalid := utf8.Valid(b)
	println("Valid UTF-8 bytes:", bvalid)
	checkBytes("param bytes", b)

	// Test EncodeRune
	var buf [4]byte
	n := utf8.EncodeRune(buf[:], '世')
	println("Encoded rune size:", n)

	// Test RuneLen
	runeLen := utf8.RuneLen('世')
	println("Rune length:", runeLen)

	// Test ValidRune
	validRune := utf8.ValidRune('世')
	println("Valid rune:", validRune)

	// Test constants
	println("RuneSelf:", utf8.RuneSelf)
	println("MaxRune:", utf8.MaxRune)
	println("UTFMax:", utf8.UTFMax)

	windows()
	encode()
}

// windows reads slices whose bounds cut a rune, which must hide the bytes of
// the backing array outside them.
func windows() {
	text := "a\xffé世"
	b := []byte(text)
	for i := range len(b) + 1 {
		r, size := utf8.DecodeRune(b[i:])
		last, lastSize := utf8.DecodeLastRune(b[:i])
		fromString, stringSize := utf8.DecodeLastRuneInString(text[:i])
		println("window:", i, r, size, last, lastSize, fromString, stringSize,
			utf8.FullRune(b[i:]), utf8.RuneCount(b[:i]), utf8.Valid(b[i:]))
	}

	// An array and spare capacity are windows of their backing too.
	array := [5]byte{'x', 0xc3, 0xa9, 'y'}
	println("array:", utf8.RuneCount(array[1:4]), utf8.FullRune(array[1:2]))
	spare := make([]byte, 1, 4)
	println("spare:", utf8.RuneCount(spare[:3]))
	low, high := 3, 2
	expectPanic("bounds", func() { utf8.RuneCount(b[low:high]) })
	expectPanic("low", func() { utf8.DecodeRune(b[len(b)+low:]) })
}

// encode writes runes of each size, and of none, into windows and spare
// capacity.
func encode() {
	for _, r := range []rune{'a', 0x7ff, 0x800, 0xd800, 0xffff, 0x10000, 0x10ffff, 0x110000, -1} {
		var buf [6]byte
		n := utf8.EncodeRune(buf[1:], r)
		println("encode:", n, utf8.RuneLen(r), buf[0], buf[1], buf[2], buf[3], buf[4], buf[5])
	}
	spare := make([]byte, 1, 8)
	extended := utf8.AppendRune(spare, 'é')
	println("append:", len(extended), cap(extended), spare[:3][1], spare[:3][2])
	expectPanic("encode", func() { utf8.EncodeRune(make([]byte, 2), '世') })
}

// expectPanic prints the panic of f.
func expectPanic(label string, f func()) {
	defer func() {
		if err, ok := recover().(error); ok {
			println(label, "panic:", err.Error())
		}
	}()
	f()
}
