package main

import (
	"github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/draw"
	"github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/window"
)

// open returns a window that uses drawer, which may be nil. Its signature
// makes the files that call it import the types of the draw package.
func open(drawer *draw.Drawer) *window.Window {
	return &window.Window{Base: window.Base[*draw.Drawer]{Draw: drawer}}
}
