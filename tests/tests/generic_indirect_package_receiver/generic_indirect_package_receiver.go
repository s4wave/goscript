package main

import "github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/window"

// main only needs the types of the draw package, except for the method of
// draw.Drawer that the calls of the promoted method of window.Base pass.
func main() {
	println(window.New(3).Drawn())
	println(open(nil).Drawn())
}
