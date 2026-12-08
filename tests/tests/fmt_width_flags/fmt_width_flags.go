package main

import (
	"fmt"
	"math"
)

// The 0 flag pads a number with zeros after its sign and base prefix, and
// pads an infinity or NaN with spaces. The - flag overrides it.
func main() {
	println(fmt.Sprintf("[%08.3f]", 3.14159))
	println(fmt.Sprintf("[%08.3f]", -3.14159))
	println(fmt.Sprintf("[%+08.2f]", 2.5))
	println(fmt.Sprintf("[%08.2e]", -1.5))
	println(fmt.Sprintf("[%08f]", math.Inf(-1)))
	println(fmt.Sprintf("[%08.2f]", math.NaN()))
	println(fmt.Sprintf("[%-08.3f]", 3.14159))
	println(fmt.Sprintf("[%08.3f]", 12345678.9))
	println(fmt.Sprintf("[%08d]", -42))
	println(fmt.Sprintf("[%+06d]", 42))
	println(fmt.Sprintf("[% 06d]", 42))
	println(fmt.Sprintf("[%#08x]", 255))
	println(fmt.Sprintf("[%08x]", -255))
	println(fmt.Sprintf("[%06s]", "ab"))
	println(fmt.Sprintf("[%8.3f]", -3.14159))
	println(fmt.Sprintf("[%07.2f]", 0.0))

	// Precision on string, quoted, hex-string, and integer verbs.
	println(fmt.Sprintf("[%.2s]", "abc"))
	println(fmt.Sprintf("[%5.1s]", "abc"))
	println(fmt.Sprintf("[%-5.1s]", "abc"))
	println(fmt.Sprintf("[%05.1s]", "abc"))
	println(fmt.Sprintf("[%.0s]", "abc"))
	println(fmt.Sprintf("[%.s]", "abc"))
	println(fmt.Sprintf("[%.2s]", "日本語"))
	println(fmt.Sprintf("[%5.2s]", "日本語"))
	println(fmt.Sprintf("[%.2s]", []byte("日本語")))
	println(fmt.Sprintf("[%.2q]", "日本語"))
	println(fmt.Sprintf("[%8.2q]", "abc"))
	println(fmt.Sprintf("[%.2x]", "abc"))
	println(fmt.Sprintf("[%8.2x]", "abc"))
	println(fmt.Sprintf("[%08.2x]", "abc"))
	println(fmt.Sprintf("[%.0x]", "abc"))
	println(fmt.Sprintf("[%8.3d]", 7))
	println(fmt.Sprintf("[%08.3d]", 7))
	println(fmt.Sprintf("[%08.3d]", -7))
	println(fmt.Sprintf("[%-8.3d]", 7))
	println(fmt.Sprintf("[%+8.3d]", 7))
	println(fmt.Sprintf("[%.0d]", 0))
	println(fmt.Sprintf("[%.d]", 0))
	println(fmt.Sprintf("[%5.0d]", 0))
	println(fmt.Sprintf("[%05.0d]", 0))
	println(fmt.Sprintf("[%+.0d]", 0))
	println(fmt.Sprintf("[%#.0x]", 0))
	println(fmt.Sprintf("[%.0d]", 5))
	println(fmt.Sprintf("[%#8.4x]", 0x1a))
	println(fmt.Sprintf("[%#08.4x]", 0x1a))
	println(fmt.Sprintf("[%#8.4X]", 0x1a))
	println(fmt.Sprintf("[%#8.4o]", 7))
	println(fmt.Sprintf("[%#8.4b]", 5))
	println(fmt.Sprintf("[%08.4b]", 5))
}
