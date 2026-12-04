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
}
